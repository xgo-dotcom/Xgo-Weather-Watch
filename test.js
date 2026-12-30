"use strict";
/* Xgo Weather Watch — tests. Run: node test.js */
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
let pass = 0, fail = 0;
function ok(cond, name) { if (cond) pass++; else { fail++; console.log("FAIL:", name); } }
function has(s, name) { ok(html.includes(s), name || ("has: " + s.slice(0, 60))); }
function hasnt(s, name) { ok(!html.toLowerCase().includes(s.toLowerCase()), name || ("lacks: " + s)); }

/* files */
["index.html","icon.webp","README.md","LICENSE","CODEOWNERS","CONTRIBUTING.md","BRANCH-PROTECTION.md","CODE_OF_CONDUCT.md","test.js", ".gitignore", "SECURITY.md","SUPPORT.md"]
  .forEach(f => ok(fs.existsSync(path.join(dir, f)), "file exists " + f));
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("All Rights Reserved"), "license ARR");
ok(fs.readFileSync(path.join(dir,"CODEOWNERS"),"utf8").includes("@xgo-dotcom"), "codeowners moelzy");
ok(fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8").toLowerCase().includes("ask first"), "contributing ask first");
ok(readme.includes("18 top-level entries"), "readme 18 top-level entries");

/* identity / style from SpaceX Live Watch */
has("Xgo Weather Watch", "title name"); has("v1000.0", "version"); has("A$20/month", "price");
has("Joel Garland / Xgo", "copyright"); has('name="viewport"', "viewport phone");
has("nav.rail", "left rail"); has("perspective:520px", "3d perspective");
has("preserve-3d", "preserve-3d"); has("railPopIn", "pop animation");
has("Spacey cosmic icon buttons", "spacey rail"); has("nebula", "nebula rail");
has("orbit ring", "orbit ring"); has("starTwinkle", "star twinkle");
has("prefers-reduced-motion", "reduced motion");
has("Readable font pass", "readable font"); has("font-size:15.5px", "smaller clearer font");
has("line-height:1.55", "font line height"); has("font-weight:500", "font weight");

/* watermark icon */
has("Big transparent 3D realistic watermark icon behind the XGO writing", "watermark comment");
has(".brand .logo{position:absolute", "watermark absolute");
has("width:clamp(250px,68vw,390px)", "watermark big");
has("opacity:.30", "watermark transparent");
has("wmFloat3d", "watermark 3d float"); has("wmParallax", "watermark parallax");
has("mask-image:radial-gradient(circle", "watermark faded edges");
has(".brand>div{position:relative;z-index:2}", "writing above watermark");
has('aria-hidden="true" title="AI-generated illustration', "watermark honest label");
has('href="data:image/webp;base64,', "favicon embedded");
has('src="data:image/webp;base64,', "logo embedded");
ok((html.match(/data:image\/webp;base64,/g)||[]).length===4, "icon embedded 3x + v4 hero");
has("icon embedded as base64 data URI", "icon embed comment");
hasnt('src="icon.webp"', "no external logo ref");
const iconB64=(html.match(/src="data:image\/webp;base64,([A-Za-z0-9+/=]+)"/)||[])[1]||"";
ok(Buffer.from(iconB64,"base64").equals(fs.readFileSync(path.join(dir,"icon.webp"))), "embedded icon matches icon.webp");
ok(fs.statSync(path.join(dir,"icon.webp")).size<100000, "icon compressed <100KB");

/* sections */
["home","forecast","clouds","radar","storm","uv","log","links","glossary","help"].forEach(p=>{
  has('data-page="'+p+'"', "rail button "+p);
  has('id="page-'+p+'"', "page "+p);
});

/* labelled SVG diagram 4 steps */
has("<svg", "svg diagram"); has('role="img"', "svg labelled role");
["1 · Check BOM","2 · Look at sky","3 · Watch radar","4 · Log it",
 "Picture diagram — 4 steps","forecast + warnings","clouds tell a story",
 "which way is rain moving?","what you actually saw"].forEach(s=>has(s,"diagram: "+s));

/* forecast */
["rainChance","rainChanceVal","rainChanceOut","rainAmtOut","windKmh","windConvert","windOut"]
  .forEach(id=>has('id="'+id+'"', "forecast "+id));
ok((html.match(/data-amt=/g)||[]).length===5, "5 rain amount buttons");
["Chance of rain","probability","Feels like","Warnings beat forecasts","1.852"].forEach(s=>has(s,"forecast text "+s));

/* clouds */
ok((html.match(/data-cloud=/g)||[]).length===9, "9 cloud cards");
ok((html.match(/data-level=/g)||[]).length===5, "5 cloud filters");
["Cumulus","Stratus","Cirrus","Cumulonimbus","Nimbostratus","Altocumulus"].forEach(s=>has(s,"cloud "+s));
["quizQ","quizRow","quizOut","quizNext","quizScore"].forEach(id=>has('id="'+id+'"', "quiz "+id));

/* radar */
has('id="radarCanvas"', "radar canvas"); has("SIMULATION — NOT LIVE", "radar sim label");
has("teaching simulation", "radar sim explained");
["radarPause","radarReset","radarLegendOut"].forEach(id=>has('id="'+id+'"', "radar "+id));
ok((html.match(/data-dBZ=/g)||[]).length===4, "4 dBZ legend buttons");
["dBZ","virga","Ghost echoes","requestAnimationFrame"].forEach(s=>has(s,"radar text "+s));

/* storm */
["stormList","stormBar","stormCount","resetStorm","thunderSecs","thunderCalc","thunderOut"]
  .forEach(id=>has('id="'+id+'"', "storm "+id));
has("xgo-weather-storm", "storm storage");
has("Never drive, walk or play through floodwater", "floodwater safety");
has("When thunder roars, go indoors", "lightning rule");
has("30 minutes after the last thunder", "30 min rule");

/* uv/heat */
["uvRange","uvVal","uvPin","uvOut","heatTemp","heatHum","heatCalc","heatOut"]
  .forEach(id=>has('id="'+id+'"', "uv "+id));
["Slip, Slop, Slap, Seek, Slide","Extreme","rough"].forEach(s=>has(s,"uv text "+s));

/* log */
["logWhen","logPlace","logCond","logTemp","logRain","logNote","logAdd","logSample",
 "logList","logCopy","logClear","statCount","statAvg","statRain","statStorm"]
  .forEach(id=>has('id="'+id+'"', "log "+id));
has("xgo-weather-log", "log storage"); has("localStorage", "localStorage");
has("esc(", "log escapes html"); has("Tap again to clear ALL", "log clear two-tap");

/* links */
const urls=[...html.matchAll(/https?:\/\/[^\s"'<]+/g)].map(m=>m[0]);
const allowed=["https://www.bom.gov.au/","https://www.bom.gov.au/australia/warnings/",
 "https://www.bom.gov.au/australia/radar/","https://www.bom.gov.au/uv/",
 "https://www.sunsmart.com.au/","https://www.ses.qld.gov.au/"];
allowed.forEach(u=>has('href="'+u+'"', "link "+u));
const paymentLinkRe = /^https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s"\'<]+$/;
urls.forEach(u=>ok(allowed.includes(u)||paymentLinkRe.test(u), "only allowed url: "+u));
ok((html.match(/class="linkcard"/g)||[]).length===6, "6 link cards");
ok((html.match(/OFFICIAL/g)||[]).length>=4, "official tags");
has("THIRD PARTY", "third party label");
has('id="linksLinkDetail"', "linkdetail panel");
has("📋 Copy link", "copy link button"); has("showLinkDetail", "linkdetail fn");
has("no preventDefault: the anchor still opens in a new tab", "linkdetail never blocks");
has("navigator.clipboard.writeText", "clipboard"); has("fallbackCopy", "copy fallback");
ok((html.match(/target="_blank" rel="noopener noreferrer"/g)||[]).length>=6, "links new tab noopener");

/* glossary */
has('id="glossSearch"', "glossary search");
ok((html.match(/class="gloss"/g)||[]).length===12, "12 glossary entries");

/* honest limits / no fake claims */
["not live weather","Bureau of Meteorology (BOM)","bom.gov.au","call <b>000</b>",
 "Not affiliated","AI-generated icon illustration — not a weather photo","Sound-free"]
 .forEach(s=>has(s,"honest: "+s.slice(0,40)));
["live radar feed","guaranteed forecast","official BOM app","real-time weather data"]
 .forEach(s=>hasnt(s,"no fake claim: "+s));
hasnt("<iframe","no iframe"); hasnt("<video","no video"); hasnt("<audio","no audio");
hasnt("fetch(","no fetch"); hasnt("XMLHttpRequest","no xhr"); hasnt("getUserMedia","no camera");
ok(readme.includes("Not live weather"), "readme honest not live");
ok(readme.includes("SIMULATION"), "readme simulation");
ok(readme.includes("A$20/month"), "readme price");

/* JS syntax + wiring: every button handled */
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
ok(scripts.length===2, "2 inline scripts");
scripts.forEach((s,i)=>{ let okSyn=true; try{new Function(s)}catch(e){okSyn=false;console.log(e.message)} ok(okSyn,"script "+i+" syntax"); });
const main=scripts[0];
const idsUsed=[...main.matchAll(/\$\("([A-Za-z]+)"\)/g)].map(m=>m[1]);
[...new Set(idsUsed)].forEach(id=>ok(html.includes('id="'+id+'"'), "id exists for JS: "+id));
ok(idsUsed.length>=30, "JS wires many ids: "+idsUsed.length);
const btnIds=[...html.matchAll(/<button[^>]* id="([A-Za-z]+)"/g)].map(m=>m[1]);
btnIds.forEach(id=>ok(main.includes('$("'+id+'")'), "button wired: "+id));
ok(btnIds.length>=11, "many wired buttons: "+btnIds.length);
["data-goto","data-amt","data-level","data-dBZ","data-copy","data-page"].forEach(a=>
  ok(main.includes(a)||main.includes("dataset."+a.slice(5)), "handler for "+a));

/* logic replicated checks */
function thunderKm(s){return s/3}
ok(thunderKm(9)===3, "thunder 9s = 3km"); ok(thunderKm(30)===10, "thunder 30s = 10km");
ok(Math.abs(30/1.852-16.2)<0.05, "wind 30kmh ~16.2kn");

console.log(pass+"/"+(pass+fail)+" tests passed");
process.exit(fail?1:0);
