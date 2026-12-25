// Skyfolk 0.3.3, calendar file "serbia": the calendar facts of its holidays, built from src/seasons/ and src/entries/ by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when a card follows this calendar, or names a show it does not know yet, and when the visual editor opens (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const calendar = "serbia";
export default [
  {"id":"bozic-rs","name":"Božić","date":["fixed",1,7,1,9],"cultures":["serbia"],"parts":{"lead":{"days":1},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.6"},
  {"id":"djurdjevdan-rs","name":"Đurđevdan","date":["fixed",5,6,5,6],"cultures":["serbia"],"parts":{"lead":{"days":1},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.3.0"},
  {"id":"nikoljdan-rs","name":"Nikoljdan","date":["fixed",12,19,12,19],"cultures":["serbia"],"parts":{"lead":{"days":1},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.3.0"},
  {"id":"nova-godina-rs","name":"Nova godina","date":["fixed",12,31,1,2],"cultures":["serbia"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.8"},
  {"id":"prvi-maj-rs","name":"Prvi maj","date":["fixed",5,1,5,2],"cultures":["serbia"],"parts":{"lead":{"days":1},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.6"},
  {"id":"ramazanski-bajram-novi-pazar-rs","name":"Ramazanski bajram (Novi Pazar calendar)","date":["islamic",10,1,3,{"2027":"2027-03-09","2028":"2028-02-26","2029":"2029-02-14","2030":"2030-02-04","2031":"2031-01-24","2032":"2032-01-14","2033":["2033-01-02","2033-12-23"],"2034":"2034-12-12","2035":"2035-12-01"}],"cultures":["serbia"],"parts":{"lead":{"days":2},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["Muslim communities"],"since":"0.3.0"},
  {"id":"sretenje-rs","name":"Sretenje","date":["fixed",2,15,2,16],"cultures":["serbia"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.6"},
  {"id":"sveti-sava-rs","name":"Sveti Sava","date":["fixed",1,27,1,27],"cultures":["serbia"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.3.0"},
  {"id":"vaskrs-rs","name":"Vaskrs","date":["orthodoxEaster",0,3],"cultures":["serbia"],"parts":{"lead":{"days":2},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.8"},
  {"id":"vrbica-rs","name":"Vrbica","date":["orthodoxEaster",-8,1],"cultures":["serbia"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.3.0"},
  {"id":"ramazanski-bajram-beograd-rs","name":"Ramazanski bajram (Belgrade calendar)","date":["islamic",10,1,3,{"2027":"2027-03-09","2028":"2028-02-26","2029":"2029-02-14","2030":"2030-02-04","2031":"2031-01-24","2032":"2032-01-14","2033":["2033-01-02","2033-12-23"],"2034":"2034-12-12","2035":"2035-12-01"}],"cultures":["serbia"],"parts":{"lead":{"days":2},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["Muslim communities"],"since":"0.3.0","show":"ramazanski-bajram-novi-pazar-rs"},
];
