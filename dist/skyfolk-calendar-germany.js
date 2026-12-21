// Skyfolk 0.3.2, calendar file "germany": the calendar facts of its holidays, built from src/seasons/ and src/entries/ by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when a card follows this calendar, or names a show it does not know yet, and when the visual editor opens (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const calendar = "germany";
export default [
  {"id":"biikebrennen-de","name":"Biikebrennen","date":["fixed",2,21,2,21],"cultures":["germany"],"parts":{"lead":{"days":1},"day":{},"after":{"days":1}},"defaultOn":true,"snowCaps":true,"region":["Schleswig-Holstein"],"since":"0.3.3"},
  {"id":"erster-mai-de","name":"Erster Mai","date":["fixed",5,1,5,1],"cultures":["germany"],"parts":{"lead":{"days":1},"day":{},"after":{"days":1}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.3.3"},
  {"id":"fastnacht-de","name":"Fasnet","date":["westernEaster",-52,6],"cultures":["germany"],"parts":{"lead":{"days":1},"day":{},"after":{"days":1}},"defaultOn":true,"snowCaps":true,"region":["Baden-Württemberg","Bavaria"],"since":"0.3.3"},
  {"id":"funkenfeuer-de","name":"Funkenfeuer","date":["westernEaster",-42,1],"cultures":["germany"],"parts":{"lead":{"days":1},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["Baden-Württemberg","Bavaria"],"since":"0.3.3"},
  {"id":"karneval-de","name":"Karneval","date":["westernEaster",-52,6],"cultures":["germany"],"parts":{"lead":{"days":0},"day":{},"after":{"days":1}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.6"},
  {"id":"martinstag-de","name":"Martinstag","date":["fixed",11,11,11,11],"cultures":["germany","netherlands"],"parts":{"lead":{"days":1},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.6"},
  {"id":"osterbrunnen-de","name":"Osterbrunnen","date":["westernEaster",0,1],"cultures":["germany"],"parts":{"lead":{"days":2},"day":{},"after":{"days":7}},"defaultOn":true,"snowCaps":true,"region":["Bavaria"],"since":"0.3.3"},
  {"id":"ostern-de","name":"Ostern","date":["westernEaster",0,2],"cultures":["germany"],"parts":{"lead":{"days":2},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.8"},
  {"id":"osterraederlauf-de","name":"Osterräderlauf","date":["westernEaster",0,1],"cultures":["germany"],"parts":{"lead":{"days":1},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["North Rhine-Westphalia"],"since":"0.3.3"},
  {"id":"siebenschlaefer-de","name":"Siebenschläfertag","date":["fixed",6,27,6,27],"cultures":["germany"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.6"},
  {"id":"silvester-de","name":"Silvester","date":["fixed",12,31,1,1],"cultures":["germany"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.8"},
  {"id":"vatertag-de","name":"Vatertag","date":["westernEaster",39,1],"cultures":["germany"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.3.3"},
  {"id":"vogelhochzeit-de","name":"Vogelhochzeit","date":["fixed",1,25,1,25],"cultures":["germany"],"parts":{"lead":{"days":1},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["Saxony","Brandenburg"],"since":"0.3.3"},
  {"id":"weihnachten-de","name":"Weihnachten","date":["fixed",12,24,12,26],"cultures":["germany"],"parts":{"lead":{"days":2},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.8"},
  {"id":"eisheilige-de","name":"Eisheilige","date":["fixed",5,11,5,15],"cultures":["germany"],"parts":{"lead":{"days":0},"day":{},"after":{"days":1}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.3.3","show":"ijsheiligen-nl"},
  {"id":"kindertag-de","name":"Kindertag","date":["fixed",6,1,6,1],"cultures":["germany"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["the eastern states"],"since":"0.3.3","show":"unu-iunie-ro"},
  {"id":"weltkindertag-de","name":"Weltkindertag","date":["fixed",9,20,9,20],"cultures":["germany"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["the western states and Thuringia"],"since":"0.3.3","show":"unu-iunie-ro"},
  {"id":"ijsheiligen-nl","name":"IJsheiligen","date":["fixed",5,11,5,14],"cultures":["netherlands"],"parts":{"lead":{"days":0},"day":{},"after":{"days":1}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.3.1"},
  {"id":"unu-iunie-ro","name":"1 Iunie","date":["fixed",6,1,6,1],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.1.0"},
];
