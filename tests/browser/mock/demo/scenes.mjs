// Drawn camera pictures for the demo (original flat illustrations, no text).
// Each scene is (amb) => "<svg …>" on a 384 x 248 view box. The ambience goes
// in as classes on the root (night, snow) that switch a small palette, so the
// variants share the geometry. The sky is the root's CSS background.

// palette: { key: [day, night, snowDay = day, snowNight = night] } → fill rules for class "key" ("~key": stroke)
function paint(id, pal, sky) {
  let css = `.${id}{background:linear-gradient(${sky[0]},${sky[1]})}.${id}.night{background:linear-gradient(${sky[2]},${sky[3]})}`;
  for (const [k, [d, n, s = d, sn = n]] of Object.entries(pal)) {
    const p = k[0] === "~" ? "stroke" : "fill", c = k.replace("~", "");
    css += `.${id} .${c}{${p}:${d}}.${id}.night .${c}{${p}:${n}}`;
    if (s !== d) css += `.${id}.snow .${c}{${p}:${s}}`;
    if (sn !== n || s !== d) css += `.${id}.night.snow .${c}{${p}:${sn}}`;
  }
  return css + ".sn,.nt{display:none}.snow .sn,.night .nt{display:inline}.night .dy{display:none}";
}
const svg = (id, amb, indoor, css, body) =>
  `<svg class="scene ${id}${amb && amb.night ? " night" : ""}${amb && amb.snow && !indoor ? " snow" : ""}" viewBox="0 0 384 248" preserveAspectRatio="xMidYMid slice"><style>${css}</style>${body}</svg>`;

// Falling snow: about 20 dots at fixed places.
const flakes = (n = 22, seed = 7) => {
  let s = seed, out = "";
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < n; i++) out += `<circle cx="${Math.round(r() * 384)}" cy="${Math.round(r() * 236)}" r="${(1.4 + r() * 1.4).toFixed(1)}"/>`;
  return `<g class="sn" fill="#fff" fill-opacity=".9">${out}</g>`;
};
// A soft light at night: three discs.
const glow = (x, y, r) => `<g class="nt" fill="#ffd27a"><circle cx="${x}" cy="${y}" r="${r}" fill-opacity=".1"/><circle cx="${x}" cy="${y}" r="${Math.round(r * 0.62)}" fill-opacity=".16"/><circle cx="${x}" cy="${y}" r="${Math.round(r * 0.32)}" fill-opacity=".3"/></g>`;
const stars = (pts) => `<g class="nt" fill="#fff">${pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill-opacity=".85"/>`).join("")}</g>`;

function porch(amb) {
  const css = paint("porch", {
    hedge: ["#4c8748", "#22402f", "#4c8748", "#22402f"], hedge2: ["#63a05c", "#2c5039"],
    wall: ["#b4553f", "#47324a"], trim: ["#ebe3d5", "#8a87a0"],
    door: ["#2f8f88", "#1c4c58"], panel: ["#277a74", "#174150"], dwin: ["#cfe8ee", "#ffd27a"], knob: ["#e0b84a", "#b89a50"],
    ground: ["#9c968e", "#3f4358", "#d5d9df", "#6a7190"], st1: ["#cdc7bd", "#6b6f84"], st1f: ["#a8a197", "#53576a"], st2: ["#d8d2c9", "#767a8f"], st2f: ["#b4aea5", "#5d6174"],
    mat: ["#7a5a3c", "#4a3a35"], mat2: ["#8f6c4a", "#564440"], pot: ["#c46a3e", "#6a4440"], rim: ["#d77c4f", "#7a4e48"],
    bush: ["#3f7f45", "#1f3f2d"], bush2: ["#58a15b", "#2a5138"], box: ["#c9975b", "#7c6550"], tape: ["#e8cfa0", "#9a8a74"],
    lamp: ["#343a44", "#2a2f3a"], glass: ["#efe3c4", "#ffd889"], snow: ["#fff", "#dfe6f5"],
  }, ["#bfe0f2", "#e6f3fa", "#18213c", "#2b3a5e"]);
  let bricks = "";
  for (let y = 8, i = 0; y < 172; y += 12, i++) {
    bricks += `M60 ${y}H384`;
    for (let x = 60 + (i % 2 ? 16 : 0); x < 384; x += 32) bricks += `M${x} ${y}v12`;
  }
  return svg("porch", amb, false, css, `
<path class="hedge" d="M0 52c12-14 26-10 34-4 9-10 24-8 30 6V204H0z"/><circle class="hedge2" cx="18" cy="78" r="9"/><circle class="hedge2" cx="44" cy="112" r="8"/><circle class="hedge2" cx="16" cy="150" r="7"/>
<rect class="wall" x="60" y="0" width="324" height="174"/><path d="${bricks}" fill="none" stroke="rgba(0,0,0,.14)" stroke-width="1.4"/>
<rect class="ground" x="0" y="172" width="384" height="76"/>
<path d="M0 236H384M40 204v44M96 222v26M300 222v26M352 204v44" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="1.5"/>
<rect class="trim" x="162" y="12" width="96" height="162" rx="2"/><rect class="door" x="171" y="21" width="78" height="153" rx="2"/>
<rect class="panel" x="180" y="94" width="27" height="66" rx="2"/><rect class="panel" x="213" y="94" width="27" height="66" rx="2"/>
<circle class="trim" cx="210" cy="54" r="19"/><circle class="dwin" cx="210" cy="54" r="15"/><path d="M210 39v30M195 54h30" stroke="rgba(0,0,0,.25)" stroke-width="2" fill="none"/>
<circle class="knob" cx="239" cy="102" r="3.6"/>
${glow(279, 72, 46)}
<rect class="lamp" x="269" y="54" width="20" height="6" rx="2"/><rect class="glass" x="272" y="60" width="14" height="22" rx="2"/><rect class="lamp" x="273" y="82" width="12" height="5" rx="1"/>
<rect class="st1" x="138" y="172" width="144" height="13"/><rect class="st1f" x="138" y="185" width="144" height="11"/>
<rect class="st2" x="116" y="196" width="188" height="13"/><rect class="st2f" x="116" y="209" width="188" height="13"/>
<rect class="mat" x="184" y="174" width="52" height="10" rx="2"/><rect class="mat2" x="188" y="176" width="44" height="6" rx="1"/>
<rect class="box" x="246" y="158" width="28" height="22" rx="1.5"/><rect class="tape" x="258" y="158" width="5" height="22"/>
<circle class="bush" cx="121" cy="148" r="27"/><circle class="bush" cx="102" cy="162" r="19"/><circle class="bush" cx="141" cy="160" r="19"/>
<circle class="bush2" cx="114" cy="140" r="9"/><circle class="bush2" cx="134" cy="152" r="7"/><circle class="bush2" cx="100" cy="160" r="6"/>
<rect class="rim" x="96" y="174" width="50" height="9" rx="2"/><path class="pot" d="M100 183h42l-6 39h-30z"/>
<g class="sn">
<path class="snow" d="M0 52c12-14 26-10 34-4 9-10 24-8 30 6v6c-6-12-20-14-30-6-8-6-22-10-34 4z"/>
<path class="snow" d="M95 140a27 27 0 0 1 52 0c-8-6-14-4-20-1-8-5-18-6-32 1z"/><path class="snow" d="M84 158a19 19 0 0 1 22-14c-8 2-14 7-22 14zM138 142a19 19 0 0 1 21 14c-7-6-13-10-21-14z"/>
<rect class="snow" x="138" y="171" width="144" height="4" rx="2"/><rect class="snow" x="116" y="195" width="188" height="4" rx="2"/>
<rect class="snow" x="245" y="156" width="30" height="4" rx="2"/><rect class="snow" x="268" y="52" width="22" height="4" rx="2"/>
<rect class="snow" x="94" y="172" width="54" height="4" rx="2"/></g>
${flakes(22, 11)}`);
}

function garden(amb) {
  const css = paint("garden", {
    far: ["#7fae86", "#1d3330", "#d9e2ea", "#59627e"], lawn: ["#7cbf5a", "#2b4a38", "#eef2f6", "#a7b1c7"], lawn2: ["#6aae4b", "#25402f", "#e2e8ee", "#9aa5bd"],
    wood: ["#b98a5a", "#4a4150"], wood2: ["#a2774b", "#3d3545"], bed: ["#5c8a3f", "#21382b", "#e8edf2", "#9ea9c0"],
    trunk: ["#7a5536", "#3a3038"], crown: ["#4f9a4c", "#1e3b2c"], crown2: ["#63b35c", "#27503a"],
    shed: ["#8fa9b7", "#3a4860"], shed2: ["#7a95a4", "#323f55"], roof: ["#c2483c", "#5b3040"], sdoor: ["#5f7b8b", "#2a3548"], swin: ["#d2e7f0", "#ffd27a"],
    stone: ["#cfc8b8", "#5a6070", "#9a9da5", "#6c7286"], snow: ["#fff", "#dfe6f5"],
  }, ["#a9d6f0", "#e2f1f8", "#101a33", "#24345a"]);
  // mowing stripes in perspective (towards x 192)
  let stripes = "";
  for (let x = -64; x < 448; x += 96) {
    const t = (v) => Math.round(192 + (v - 192) * 0.38);
    stripes += `M${x} 248L${x + 48} 248L${t(x + 48)} 112L${t(x)} 112Z`;
  }
  let boards = "";
  for (let x = 0; x < 384; x += 16) boards += `<rect class="wood" x="${x + 1}" y="66" width="13" height="48" rx="1"/>`;
  const flowers = [[20, "#e85d5d"], [52, "#f2c14e"], [148, "#e85d5d"], [176, "#ffffff"], [214, "#f2c14e"], [236, "#e85d5d"], [262, "#ffffff"]]
    .map(([x, c], i) => `<circle cx="${x}" cy="${110 + (i % 2) * 3}" r="3" fill="${c}"/>`).join("");
  return svg("garden", amb, false, css + ".garden.snow .dy{display:none}", `
${stars([[30, 14, 1.2], [88, 30, 1], [150, 10, 1.4], [212, 26, 1], [246, 8, 1.2], [330, 20, 1], [366, 34, 1.3], [120, 46, 0.9]])}
<path class="far" d="M0 70c20-20 40-22 60-12 16-18 44-18 60-2 20-14 46-12 60 4 18-16 46-14 62 2 20-12 42-10 58 4 18-12 40-12 52 0 14-8 24-6 32 0V90H0z"/>
<rect class="wood2" x="0" y="76" width="384" height="6"/><rect class="wood2" x="0" y="100" width="384" height="6"/>${boards}<rect class="snow sn" x="0" y="62" width="384" height="6" rx="3"/>
<rect class="bed" x="0" y="106" width="384" height="12"/><g class="dy">${flowers}</g>
<rect class="lawn" x="0" y="112" width="384" height="136"/><path class="lawn2" d="${stripes}"/>
<rect class="trunk" x="50" y="84" width="13" height="74" rx="3"/>
<circle class="crown" cx="56" cy="64" r="40"/><circle class="crown" cx="28" cy="88" r="26"/><circle class="crown" cx="86" cy="90" r="26"/>
<circle class="crown2" cx="44" cy="52" r="14"/><circle class="crown2" cx="76" cy="74" r="10"/><circle class="crown2" cx="24" cy="84" r="8"/>
<rect class="shed" x="280" y="72" width="84" height="62"/><rect class="shed2" x="280" y="128" width="84" height="6"/>
<path class="roof" d="M270 76 322 42 374 76z"/><rect class="sdoor" x="296" y="92" width="24" height="42" rx="1"/>
${glow(339, 94, 34)}<rect class="swin" x="330" y="86" width="20" height="16" rx="1"/><path d="M340 86v16M330 94h20" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/>
${[[192, 238, 26, 9], [184, 216, 22, 7.5], [194, 197, 18, 6], [187, 181, 15, 5], [193, 167, 12, 4], [189, 156, 10, 3.4], [192, 147, 8, 2.8], [190, 139, 6, 2.2]]
    .map(([x, y, rx, ry]) => `<ellipse class="stone" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`).join("")}
<ellipse class="stone" cx="112" cy="200" rx="15" ry="4"/><rect class="stone" x="107" y="172" width="10" height="28"/>
<path class="stone" d="M90 166h44c0 7-10 11-22 11s-22-4-22-11z"/><ellipse cx="112" cy="166" rx="22" ry="4" fill="#8cc3dc" fill-opacity=".9"/>
<g class="sn"><path class="snow" d="M16 62a40 40 0 0 1 80 0c-10-8-22-6-30-2-12-8-30-8-50 2z"/><path class="snow" d="M270 76 322 42 374 76l-6 0-46-29-46 29z"/>
<path class="snow" d="M2 82a26 26 0 0 1 20-18c-8 6-14 10-20 18z"/><ellipse class="snow" cx="112" cy="165" rx="22" ry="4"/></g>
${flakes(22, 23)}`);
}

function driveway(amb) {
  const css = paint("driveway", {
    grass: ["#8cc063", "#2c4636", "#eef2f6", "#a7b1c7"], hedge: ["#4c8748", "#22402f"], hedge2: ["#63a05c", "#2c5039"],
    wall: ["#e2d4c0", "#4a4a5e"], eave: ["#6b4c3b", "#2c2836"], gtrim: ["#cfc3b1", "#3c3c50"], gdoor: ["#f2eee7", "#6b6f86"], gline: ["#d6cfc3", "#5a5e74"],
    drive: ["#bcb6ac", "#474b60", "#c9ccd2", "#5d6481"], "~dline": ["#a9a399", "#3d4155", "#b6bac2", "#525977"],
    body: ["#6f8aa3", "#3c4b62"], body2: ["#5f7891", "#334157"], cwin: ["#cfe2ec", "#27354e"], tyre: ["#2a2d33", "#17191e"], hub: ["#a2a8b0", "#5a5f6a"],
    head: ["#f6e7b4", "#ffe39a"], post: ["#5b5f66", "#2e3138"], mbox: ["#3d6b57", "#24403a"], pole: ["#4a4f57", "#262a33"], lampg: ["#f1e6c6", "#ffd889"],
    snow: ["#fff", "#dfe6f5"],
  }, ["#b5dcf2", "#e6f3fa", "#121b36", "#28385c"]);
  let panels = "";
  for (let i = 1; i < 4; i++) panels += `<rect class="gline" x="194" y="${58 + i * 25.5 - 1.5}" width="142" height="3"/>`;
  const dl = [0.33, 0.66].map((f) => `M${Math.round(24 + 360 * f)} 248L${Math.round(176 + 208 * f)} 160`).join("");
  return svg("driveway", amb, false, css, `
<rect class="grass" x="0" y="96" width="384" height="152"/>
<rect class="eave" x="140" y="12" width="244" height="11"/><rect class="wall" x="150" y="23" width="234" height="140"/>
<rect class="gtrim" x="184" y="52" width="162" height="111"/><rect class="gdoor" x="192" y="58" width="146" height="105"/>${panels}
${glow(172, 70, 30)}<rect class="pole" x="166" y="60" width="12" height="4" rx="1"/><rect class="lampg" x="168" y="64" width="8" height="12" rx="2"/>
<path class="drive" d="M24 248H384V160H176z"/><path class="dline" d="${dl}M140 200H384M90 228H384" fill="none" stroke-width="1.5"/>
<path class="snow sn" d="M24 248 176 160h7L33 248zM378 160h6v88h-6z"/>
<path class="hedge" d="M0 112c10-12 24-12 32-4 10-12 28-12 36 0 10-10 26-10 34 2 10-8 22-6 28 4V168H0z"/>
<circle class="hedge2" cx="22" cy="124" r="8"/><circle class="hedge2" cx="62" cy="120" r="7"/><circle class="hedge2" cx="100" cy="128" r="7"/><circle class="hedge2" cx="44" cy="150" r="6"/>
${glow(124, 40, 54)}<rect class="pole" x="121" y="38" width="5" height="136"/><path class="pole" d="M110 32h28l-4 8h-20z"/><rect class="lampg" x="113" y="40" width="22" height="5" rx="2"/>
<rect class="post" x="25" y="152" width="6" height="64"/><rect class="mbox" x="12" y="136" width="32" height="20" rx="5"/><rect x="18" y="143" width="14" height="3" rx="1.5" fill="rgba(0,0,0,.35)"/>
<path class="body" d="M58 206v-14c0-4 3-7 7-8l26-4 20-20h58l24 22 14 3c4 1 7 4 7 8v13z"/><path class="body2" d="M58 200h156v8H58z"/>
<path class="cwin" d="M101 182l14-16h24v16zM145 182v-16h22l17 16z"/>
<rect class="head" x="206" y="190" width="8" height="5" rx="2"/><rect x="58" y="190" width="6" height="5" rx="2" fill="#d4574a"/>
<circle class="tyre" cx="92" cy="208" r="14"/><circle class="hub" cx="92" cy="208" r="6"/><circle class="tyre" cx="180" cy="208" r="14"/><circle class="hub" cx="180" cy="208" r="6"/>
<g class="sn"><path class="snow" d="M111 160h58l4 4h-66z"/>
<path class="snow" d="M0 112c10-12 24-12 32-4 10-12 28-12 36 0 10-10 26-10 34 2 10-8 22-6 28 4v5c-8-10-20-11-28-4-8-11-24-11-34-1-8-11-26-11-36 0-8-8-22-8-32 4z"/>
<rect class="snow" x="12" y="134" width="32" height="5" rx="2.5"/><rect class="snow" x="140" y="9" width="244" height="5" rx="2"/><rect class="snow" x="108" y="29" width="32" height="4" rx="2"/></g>
${flakes(22, 37)}`);
}

function nursery(amb) {
  const css = paint("nursery", {
    floor: ["#d9b48c", "#3a3c55"], "~plank": ["#c9a37b", "#33354d"], skirt: ["#fffaf5", "#4a5372"],
    frame: ["#fffdfa", "#5a6386"], "~framel": ["#fffdfa", "#5a6386"], glass: ["#bfe0f2", "#18224a"], cur: ["#eaa9a0", "#5e4a6c"], "~cur2": ["#de968d", "#53415f"], rail: ["#b8957a", "#4a4560"],
    cot: ["#fffaf4", "#8c93b5"], mat: ["#ffffff", "#6f789e"], blanket: ["#a6d5c6", "#4d6a80"], rug: ["#bcd9cb", "#3f4a6a"], rug2: ["#a5cbb9", "#38425f"],
    shelf: ["#c79c72", "#4a4560"], b1: ["#e86f5f", "#7a4a5c"], b2: ["#f2c14e", "#8a7a52"], b3: ["#6aa8d8", "#45608a"],
    chest: ["#e8d2bd", "#3f4562"], chest2: ["#dbc2aa", "#373c57"], knob: ["#b88d64", "#5a5a75"], shade: ["#f6e2b3", "#ffd98a"], lbase: ["#c7a07a", "#6a5f6c"],
    moon: ["#f2c14e", "#e8c25a"], star: ["#7fb3d5", "#6c94b8"], "~string": ["#b8a99a", "#6a6f8f"], wmoon: ["#bfe0f2", "#f4ecd0"],
  }, ["#f8ece3", "#f1dfd2", "#2a3452", "#232c47"]);
  let bars = "";
  for (let x = 176; x < 296; x += 11) bars += `<rect class="cot" x="${x}" y="116" width="4" height="62" rx="2"/>`;
  let planks = "";
  for (let y = 204; y < 248; y += 14) planks += `M0 ${y}H384`;
  return svg("nursery", amb, true, css, `
<rect class="floor" x="0" y="190" width="384" height="58"/><path class="plank" d="${planks}" fill="none" stroke-width="1.5"/>
<rect class="skirt" x="0" y="185" width="384" height="6"/>
<rect class="rail" x="18" y="26" width="120" height="4" rx="2"/>
<rect class="frame" x="36" y="34" width="84" height="84" rx="2"/><rect class="glass" x="42" y="40" width="72" height="72"/>
<circle class="wmoon nt" cx="94" cy="60" r="10"/><circle class="glass nt" cx="99" cy="56" r="9"/>
<path class="framel" d="M78 40v72M42 76h72" stroke-width="4" fill="none"/>
<path class="cur" d="M20 30h26c-4 30 4 60-2 96H18c4-34-4-62 2-96z"/><path class="cur2" d="M28 32c2 30-2 60 2 92M36 32c-2 30 2 60-1 92" fill="none" stroke-width="2"/>
<path class="cur" d="M110 30h26c6 34-2 62 2 96h-26c-6-36 2-66-2-96z"/>
<rect class="shelf" x="314" y="74" width="60" height="5" rx="1"/>
<rect class="b1" x="319" y="60" width="14" height="14" rx="2"/><rect class="b2" x="337" y="60" width="14" height="14" rx="2"/><rect class="b3" x="355" y="60" width="14" height="14" rx="2"/>
<ellipse class="rug" cx="236" cy="226" rx="84" ry="16"/><ellipse class="rug2" cx="236" cy="226" rx="60" ry="10"/>
<path class="string" d="M235 0v40M205 40h60M210 40v14M235 40v20M262 40v10" fill="none" stroke-width="1.5"/>
<path class="moon" d="M216 54a10 10 0 1 0 2 15 8 8 0 1 1-2-15z"/>
<path class="star" d="m235 60 3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6-4.5-4 6-1z"/><path class="star" d="m262 50 2.5 5 5 .8-3.7 3.4.9 5-4.7-2.5-4.7 2.5.9-5-3.7-3.4 5-.8z"/>
<rect class="mat" x="174" y="150" width="124" height="28"/><path class="blanket" d="M210 150h88v28h-96c4-10 4-20 8-28z"/>
${bars}<rect class="cot" x="164" y="110" width="144" height="8" rx="4"/><rect class="cot" x="164" y="174" width="144" height="8" rx="3"/>
<rect class="cot" x="160" y="98" width="10" height="110" rx="3"/><rect class="cot" x="302" y="98" width="10" height="110" rx="3"/>
${glow(345, 118, 56)}
<rect class="chest" x="314" y="140" width="62" height="50" rx="3"/><path class="chest2" d="M318 164h54v2h-54z"/>
<circle class="knob" cx="345" cy="154" r="2.5"/><circle class="knob" cx="345" cy="177" r="2.5"/>
<rect class="lbase" x="341" y="124" width="8" height="16" rx="2"/><path class="shade" d="M333 106h24l6 20h-36z"/>`);
}

export const SCENES = { porch, garden, driveway, nursery };
