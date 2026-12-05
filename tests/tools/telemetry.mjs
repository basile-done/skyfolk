// Telemetry of the local full run (tests/tools/full-run.mjs): every ~2 s one
// CSV row of CPU, RAM and GPU use, the processes of the run and the shards
// running, into the run's folder (telemetry.csv); at the end a short summary
// of it (summarizeTelemetry, telemetryMd).
//
// CPU and RAM come from Node itself (os.cpus() between two samples, os.totalmem
// and os.freemem). The GPU and the process counts come from the system, from
// one process started once and kept running (not one every 2 s):
//   - Windows: one PowerShell loop reading the GPU counters
//     ('\GPU Engine(*)\Utilization Percentage', per engine type the busiest
//     engine, as the Task Manager shows them; '\GPU Adapter Memory(*)\Dedicated
//     Usage') and counting chrome* and node processes;
//   - Linux: nvidia-smi -l 2 when it exists, and the processes from /proc;
//   - elsewhere, or when the counters are missing: no GPU columns (empty).
import fs from "node:fs";
import os from "node:os";
import { spawn } from "node:child_process";

export const COLUMNS = ["time", "elapsed_s", "shards_running", "cpu_pct", "ram_used_gb", "ram_total_gb", "gpu_3d_pct", "gpu_copy_pct", "gpu_video_pct", "gpu_compute_pct", "gpu_mem_gb", "chrome_procs", "node_procs"];
export const INTERVAL_MS = 2000;

// The PowerShell loop: one JSON line per sample on stdout.
export const PS_LOOP = String.raw`
$ErrorActionPreference = 'SilentlyContinue'
$paths = '\GPU Engine(*)\Utilization Percentage', '\GPU Adapter Memory(*)\Dedicated Usage'
while ($true) {
  $t0 = [Environment]::TickCount
  $o = @{}
  $eng = @{}; $mem = 0.0; $n = 0
  foreach ($c in (Get-Counter -Counter $paths).CounterSamples) {
    $n++
    if ($c.Path -match 'adapter memory') { $mem += $c.CookedValue }
    else { $k = $c.InstanceName -replace '^pid_\d+_', ''; $eng[$k] = $eng[$k] + $c.CookedValue }
  }
  $type = @{}
  foreach ($k in $eng.Keys) { if ($k -match 'engtype_(.+)$') { $t = $matches[1]; if ($eng[$k] -gt $type[$t]) { $type[$t] = $eng[$k] } } }
  if ($n -gt 0) { $o.engines = $type; $o.mem = $mem } else { $o.error = 'no GPU counters' }
  $o.chrome = @(Get-Process -Name 'chrom*').Count
  $o.node = @(Get-Process -Name 'node').Count
  [Console]::Out.WriteLine(($o | ConvertTo-Json -Compress -Depth 3))
  $left = ${INTERVAL_MS} - ([Environment]::TickCount - $t0)
  if ($left -gt 0) { Start-Sleep -Milliseconds $left }
}
`;

// A line of the PowerShell loop → { gpu: { 3d, copy, video, compute, mem_gb } | null, chrome, node, error }.
export function parsePsLine(line) {
  let o;
  try { o = JSON.parse(line); } catch { return null; }
  const out = { chrome: o.chrome ?? null, node: o.node ?? null, gpu: null, error: o.error || null };
  if (o.engines && typeof o.engines === "object") {
    const sum = (re) => Math.min(100, Object.entries(o.engines).filter(([k]) => re.test(k)).reduce((t, [, v]) => t + (+v || 0), 0));
    out.gpu = { "3d": sum(/^3D$/i), copy: sum(/^Copy$/i), video: sum(/^Video/i), compute: sum(/^(Compute|Cuda)/i), mem_gb: (+o.mem || 0) / 1e9 };
  }
  return out;
}

// A line of nvidia-smi --query-gpu=utilization.gpu,memory.used --format=csv,noheader,nounits
// (one per GPU) → the same shape; the first GPU only.
export function parseNvidiaLine(line) {
  if (!line.trim()) return null;
  const [util, mem] = line.split(",").map((x) => +x.trim());
  if (!Number.isFinite(util)) return null;
  return { gpu: { "3d": util, copy: null, video: null, compute: null, mem_gb: Number.isFinite(mem) ? mem / 1024 : null } };
}

function cpuTimes() {
  let idle = 0, total = 0;
  for (const c of os.cpus()) { for (const v of Object.values(c.times)) total += v; idle += c.times.idle; }
  return { idle, total };
}

function procCounts() {
  if (process.platform !== "linux") return null;
  let chrome = 0, node = 0;
  try {
    for (const pid of fs.readdirSync("/proc")) {
      if (!/^\d+$/.test(pid)) continue;
      let comm = "";
      try { comm = fs.readFileSync(`/proc/${pid}/comm`, "utf8").trim(); } catch { continue; }
      if (/^chrom|headless_shell/.test(comm)) chrome++;
      else if (comm === "node") node++;
    }
  } catch { return null; }
  return { chrome, node };
}

const csvCell = (v) => (v == null || Number.isNaN(v) ? "" : typeof v === "number" ? String(Math.round(v * 10) / 10) : String(v));

// Start sampling into `csvPath`. running(): the shards running now.
// → { stop(): Promise<{ samples, gpuSource, gpuNote }> }
export function startTelemetry(csvPath, { running = () => 0, interval = INTERVAL_MS } = {}) {
  const out = fs.createWriteStream(csvPath);
  out.write(COLUMNS.join(",") + "\n");
  const t0 = Date.now();
  let last = cpuTimes(), latest = {}, samples = 0, gpuSource = "none", gpuNote = "", child = null;
  const take = (r) => { if (!r) return; if (r.error && !r.gpu) gpuNote = r.error; latest = { ...latest, ...r, gpu: r.gpu ?? latest.gpu }; };
  const lines = (stream, parse) => {
    let buf = "";
    stream.setEncoding("utf8");
    stream.on("data", (d) => { buf += d; let i; while ((i = buf.indexOf("\n")) >= 0) { take(parse(buf.slice(0, i).trim())); buf = buf.slice(i + 1); } });
  };
  try {
    if (process.platform === "win32") {
      child = spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-EncodedCommand", Buffer.from(PS_LOOP, "utf16le").toString("base64")], { stdio: ["ignore", "pipe", "ignore"], windowsHide: true });
      gpuSource = "Windows GPU counters (PowerShell)";
      lines(child.stdout, parsePsLine);
    } else if (process.platform === "linux") {
      child = spawn("nvidia-smi", ["--query-gpu=utilization.gpu,memory.used", "--format=csv,noheader,nounits", "-l", String(Math.round(interval / 1000))], { stdio: ["ignore", "pipe", "ignore"] });
      gpuSource = "nvidia-smi";
      lines(child.stdout, parseNvidiaLine);
    }
    child?.on("error", () => { gpuSource = "none"; gpuNote = "no GPU tool"; child = null; });
    child?.on("exit", () => { child = null; });
  } catch { child = null; gpuSource = "none"; }
  const sample = () => {
    const now = cpuTimes(), dt = now.total - last.total, cpu = dt > 0 ? 100 * (1 - (now.idle - last.idle) / dt) : null;
    last = now;
    const procs = procCounts() || latest;
    const g = latest.gpu || {};
    const row = [new Date().toISOString(), (Date.now() - t0) / 1000, running(), cpu, (os.totalmem() - os.freemem()) / 1e9, os.totalmem() / 1e9,
      g["3d"], g.copy, g.video, g.compute, g.mem_gb, procs.chrome, procs.node];
    out.write(row.map(csvCell).join(",") + "\n");
    samples++;
  };
  const timer = setInterval(sample, interval);
  timer.unref();
  const kill = () => { try { child?.kill(); } catch { /* gone */ } };
  process.once("exit", kill);
  return {
    stop: () => new Promise((resolve) => {
      clearInterval(timer);
      sample();
      kill();
      out.end(() => resolve({ samples, gpuSource: latest.gpu ? gpuSource : "none", gpuNote: latest.gpu ? "" : gpuNote || (gpuSource === "none" ? "no GPU counters on this system" : `no reading from ${gpuSource}`) }));
    }),
  };
}

// telemetry.csv → per column { avg, median, p95, peak, peakAt } (numbers
// only; a column with no value is left out), the samples, the span, and the
// same while every shard planned was running (busy: shards_running at its
// maximum).
export function summarizeTelemetry(csv) {
  const [head, ...rows] = csv.trim().split(/\r?\n/);
  const cols = head.split(",");
  const data = rows.map((r) => Object.fromEntries(r.split(",").map((v, i) => [cols[i], v])));
  const stats = (sel) => {
    const out = {};
    for (const c of cols.filter((c) => !["time", "elapsed_s"].includes(c))) {
      const vals = sel.map((d) => [d[c] === "" ? NaN : +d[c], d.time]).filter(([v]) => Number.isFinite(v));
      if (!vals.length) continue;
      const sorted = vals.map(([v]) => v).sort((a, b) => a - b), pick = (q) => sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))];
      const [peak, peakAt] = vals.reduce((m, x) => (x[0] > m[0] ? x : m));
      out[c] = { avg: sorted.reduce((a, b) => a + b, 0) / sorted.length, median: pick(0.5), p95: pick(0.95), peak, peakAt };
    }
    return out;
  };
  const maxRunning = Math.max(0, ...data.map((d) => +d.shards_running || 0));
  return {
    samples: data.length,
    from: data[0]?.time, to: data.at(-1)?.time,
    all: stats(data),
    busy: maxRunning ? { shards: maxRunning, samples: data.filter((d) => +d.shards_running === maxRunning).length, ...stats(data.filter((d) => +d.shards_running === maxRunning)) } : null,
  };
}

const r1 = (x) => (Math.round(x * 10) / 10).toString();
const at = (iso) => (iso ? new Date(iso).toTimeString().slice(0, 8) : "");
const LABELS = { cpu_pct: ["CPU", "%"], ram_used_gb: ["RAM used", " GB"], gpu_3d_pct: ["GPU 3D", "%"], gpu_copy_pct: ["GPU copy", "%"], gpu_video_pct: ["GPU video", "%"], gpu_compute_pct: ["GPU compute", "%"], gpu_mem_gb: ["GPU dedicated memory", " GB"], chrome_procs: ["Chrome processes", ""], node_procs: ["node processes", ""] };
// The summary as Markdown lines.
export function telemetryMd(t, { gpuSource = "", gpuNote = "" } = {}) {
  if (!t || !t.samples) return ["No telemetry samples."];
  const total = t.all.ram_total_gb ? ` of ${r1(t.all.ram_total_gb.peak)} GB` : "";
  const lines = [`${t.samples} samples, ${at(t.from)} to ${at(t.to)}. GPU: ${gpuSource && gpuSource !== "none" ? gpuSource : `not measured${gpuNote ? ` (${gpuNote})` : ""}`}.`, "",
    "| Measure | Average | Median | 95th pct | Peak | Peak at |" + (t.busy ? ` Avg, ${t.busy.shards} shards running |` : ""), "|---|---|---|---|---|---|" + (t.busy ? "---|" : "")];
  for (const [c, [name, unit]] of Object.entries(LABELS)) {
    const s = t.all[c];
    if (!s) continue;
    const b = t.busy?.[c];
    lines.push(`| ${name}${c === "ram_used_gb" ? total : ""} | ${r1(s.avg)}${unit} | ${r1(s.median)}${unit} | ${r1(s.p95)}${unit} | ${r1(s.peak)}${unit} | ${at(s.peakAt)} |` + (t.busy ? ` ${b ? r1(b.avg) + unit : ""} |` : ""));
  }
  return lines;
}
