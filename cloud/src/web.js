export const PAGE = String.raw`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><title>RelayX Home Automation</title><style>
:root{--bg:#EFE9FB;--tx:#241647;--mut:#6A5B8C;--card:#fff;--bd:#E1D8F5;--side:#2B1B5E}
@media(prefers-color-scheme:dark){:root{--bg:#0E0B1A;--tx:#EDEAF7;--mut:#A79FC4;--card:#171329;--bd:#2A2447;--side:#120E26}}
*{box-sizing:border-box}[hidden]{display:none!important}
body{margin:0;background:var(--bg);color:var(--tx);font:16px/1.5 system-ui,sans-serif}
.app{display:flex;min-height:100vh}
.side{width:210px;background:var(--side);color:#fff;padding:22px 16px;display:flex;flex-direction:column;gap:8px}
.logo{font-size:28px;font-weight:700;font-style:italic}.logo b{color:#7CFFC0}
.sub{font-size:11px;letter-spacing:3px;color:#7CFFC0;margin-bottom:18px}
.nav{padding:10px 12px;border-radius:10px;background:#12A150}
.out{margin-top:auto;background:none;border:1px solid #6b5ca8;color:#fff;border-radius:10px;padding:9px;cursor:pointer;font:inherit}
.col{flex:1;min-width:0}.top{display:none}
.main{max-width:1100px;margin:0 auto;padding:24px}
h1{font-size:22px;margin:0}.who{font-size:13px;color:var(--mut)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:18px 0}
.st{border-radius:16px;padding:14px;color:#fff}.st b{display:block;font-size:26px}.st span{font-size:13px}
.g{background:#12A150}.bl{background:#1E7FE0}.am{background:#FFB020;color:#2B1A00}.vi{background:#7C4DDB}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.t{border:1px solid var(--bd);border-radius:16px;padding:16px;text-align:left;background:var(--card);color:var(--tx);cursor:pointer;font:inherit;transition:transform .15s}
.t:hover{transform:translateY(-2px)}.t.on{background:#12A150;border-color:#12A150;color:#fff}
.n{font-weight:600;margin-top:8px}.s{font-size:13px;opacity:.8}
.msg{color:#E24B4A;min-height:22px;margin-top:12px}
.box{max-width:360px;margin:12vh auto;padding:24px;background:var(--card);border:1px solid var(--bd);border-radius:16px}
input{width:100%;padding:12px;margin:6px 0;border:1px solid var(--bd);border-radius:10px;background:var(--bg);color:var(--tx);font:inherit}
.go{width:100%;padding:12px;margin-top:8px;border:0;border-radius:10px;background:#12A150;color:#fff;font:inherit;font-weight:600;cursor:pointer}
.t:focus-visible,.go:focus-visible,.out:focus-visible{outline:2px solid #7CFFC0;outline-offset:2px}
@media(max-width:899px){.side{display:none}.top{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:var(--side);color:#fff}.top .logo{font-size:22px}.top .out{margin:0;padding:6px 12px}.main{padding:16px}.stats{grid-template-columns:repeat(2,1fr)}}
select{padding:12px;margin:6px 0;border:1px solid var(--bd);border-radius:10px;background:var(--bg);color:var(--tx);font:inherit}
.tm{margin-top:22px;border:1px solid var(--bd);border-radius:16px;padding:16px;background:var(--card);max-width:520px}.tm h2{margin:0 0 4px;font-size:18px}
.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.row>*{flex:1;min-width:120px}.row .who{flex:0 0 auto;min-width:0}.row .go{width:auto}
.c{padding:8px 12px;border:1px solid var(--bd);border-radius:20px;background:var(--bg);color:var(--tx);cursor:pointer;font:inherit;flex:0 0 auto;min-width:0}
.tb{background:#1E7FE0}.cx{background:none;border:1px solid #E24B4A;color:#E24B4A}.sv{background:#7C4DDB}.al{background:#E24B4A}
.sch{max-width:520px}
.shr{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 0;border-top:1px solid var(--bd);margin-top:8px}
.shr input,.shr select{width:auto;margin:0;padding:9px 10px;min-width:0;color-scheme:light dark}
.shti{order:1}.shdv{order:2;flex:1 1 90px}.shon{order:3}
.shx{order:4;margin-left:auto;background:none;border:0;color:#E24B4A;font:inherit;font-size:22px;line-height:1;cursor:pointer;padding:4px 8px}
.shd{order:5;flex:1 1 100%;display:flex;gap:4px}
.dy{flex:1;min-width:0;padding:8px 0;border:1px solid var(--bd);border-radius:10px;background:var(--bg);color:var(--mut);font:inherit;font-size:12px;cursor:pointer}
.dy.o{background:#7C4DDB;border-color:#7C4DDB;color:#fff}
.shb{display:flex;gap:8px;align-items:center;margin-top:12px}
.shb .go{width:auto;margin:0;padding:10px 18px}
.go:disabled,.c:disabled{opacity:.45;cursor:not-allowed}
.shx:focus-visible,.dy:focus-visible{outline:2px solid #7CFFC0;outline-offset:2px}
@media(min-width:900px){.sch{max-width:720px}.shd{order:2;flex:0 0 auto}.shdv{order:3}.shon{order:4}.shx{order:5}.dy{flex:none;width:36px}}
</style></head><body>
<div id="login" hidden><div class="box"><div class="logo" style="color:var(--tx)">Relay<b style="color:#12A150">X</b></div><div class="sub" style="color:#12A150">HOME AUTOMATION</div>
<input id="esp" placeholder="Controller ID" autocomplete="username"><input id="tok" type="password" placeholder="Controller token" autocomplete="current-password">
<button class="go" id="go">Sign in</button><div class="msg" id="lerr"></div><div class="who">You stay signed in on this device for 90 days.</div></div></div>
<div id="app" class="app" hidden>
<aside class="side"><div class="logo">Relay<b>X</b></div><div class="sub">HOME AUTOMATION</div><div class="nav">Home</div><button class="out" id="out1">Sign out</button></aside>
<div class="col"><header class="top"><div class="logo">Relay<b>X</b></div><button class="out" id="out2">Sign out</button></header>
<main class="main"><h1 id="room"></h1><div class="who" id="who"></div>
<div class="stats"><div class="st g"><b id="s1">0</b><span>Devices</span></div><div class="st bl"><b>1</b><span>Rooms</span></div><div class="st am"><b id="s2">0</b><span>ON now</span></div><div class="st vi"><b id="s3"></b><span>Access</span></div></div>
<div class="tiles" id="tiles"></div>
<div class="tm" id="scbox"><h2>Scenes</h2><div class="who">One tap sets several devices.</div><div id="scn"></div></div>
<div class="tm" id="tm"><h2>Timer</h2><div class="who">After the time you choose, the device switches to the state you pick.</div>
<div class="row"><select id="tch"></select><select id="ton"><option value="0">Turn OFF</option><option value="1">Turn ON</option></select></div>
<div class="row"><input id="tmin" type="number" min="1" max="1440" value="30" inputmode="numeric"><span class="who">minutes</span></div>
<div class="row"><button class="c" data-m="15">15 min</button><button class="c" data-m="30">30 min</button><button class="c" data-m="60">1 h</button><button class="c" data-m="120">2 h</button></div>
<div class="row"><button class="go tb" id="tgo">Start timer</button><button class="go cx" id="tcx">Cancel timer</button></div>
<div class="who" id="tinfo"></div></div>
<div class="tm sch" id="sch"><h2>Schedules</h2><div class="who">The controller runs these by its own clock. Up to 20; saving replaces the whole list.</div>
<div id="shl"></div>
<div class="shb"><button class="c" id="shadd" disabled>+ Add schedule</button><button class="go sv" id="shsv" disabled>Save schedules</button></div>
<div class="who" id="shinfo"></div></div>
<div class="tm" id="nm"><h2>Names</h2><div class="who">Rename the room and its devices.</div><div id="nml"></div><div class="shb"><button class="go sv" id="nmsv" disabled>Save names</button></div><div class="who" id="nminfo"></div></div>
<div class="tm" id="sec"><h2>Security</h2><div class="who">Signs out this browser and every other browser or device using this controller. The token is needed again.</div><div class="shb"><button class="go cx" id="soall">Sign out everywhere</button></div></div>
<div class="tm" id="ao"><h2>Auto-off</h2><div class="who">Switches a device OFF after it has been ON this long. 0 means never.</div><div id="aol"></div><div class="shb"><button class="go sv" id="aosv" disabled>Save auto-off</button></div><div class="who" id="aoinfo"></div></div>
<div class="msg" id="msg"></div></main></div></div>
<script>
(function(){
var $=function(i){return document.getElementById(i)},pend={},last=null;
var P={bulb:"M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",plug:"M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0V7zM12 16v6",fan:"M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4M12 10c0-4 1-7 4-7s2 5-4 7M14 12c4 0 7 1 7 4s-5 2-7-4M12 14c0 4-1 7-4 7s-2-5 4-7M10 12c-4 0-7-1-7-4s5-2 7 4",tv:"M5 5h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM8 21h8",sw:"M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM12 7v4"};
function kind(t){t=t.toLowerCase();return t.indexOf("light")>=0?"bulb":t.indexOf("fan")>=0?"fan":t.indexOf("outlet")>=0?"plug":t.indexOf("tv")>=0?"tv":"sw"}
function svg(k){return '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+P[k]+'"/></svg>'}
function show(w){if(w==="l"){aoDone=false;aoDirty=false}$("login").hidden=w!=="l";$("app").hidden=w!=="a"}
function fx(p,body){var o={credentials:"same-origin",headers:{"content-type":"application/json","x-rx":"1"}};if(body){o.method="POST";o.body=JSON.stringify(body)}return fetch(p,o)}
function msg(t,g){var e=$("msg");e.style.color=g?"#12A150":"";e.textContent=t;setTimeout(function(){e.textContent=""},4000)}
function render(d){
last=d;$("room").textContent=d.room;var who=d.owner?"Owner":"Home";var ol=d.online===true?"online":d.online===false?"offline":"status unknown";$("who").textContent="Signed in as "+who+" - Controller "+ol;$("who").style.color=d.online===true?"#12A150":d.online===false?"#D93025":"";$("s3").textContent=who;
var n=0,box=$("tiles");box.textContent="";
d.devices.forEach(function(v){var on=v.on,q=pend[v.ch];if(q&&Date.now()-q.t<8000)on=q.on;if(on)n++;
var b=document.createElement("button");b.className="t"+(on?" on":"");b.innerHTML=svg(kind(v.type));
var a=document.createElement("div");a.className="n";a.textContent=v.name;
var s=document.createElement("div");s.className="s";s.textContent=on?"ON":"OFF";
b.appendChild(a);b.appendChild(s);b.onclick=function(){tog(v.ch,on)};box.appendChild(b)});
$("s1").textContent=d.devices.length;$("s2").textContent=n;fillSel(d);nrender(d);if(!aoDone){aoDone=true;aoload()}}
function load(){return fx("/web/api/state").then(function(r){if(r.status===401){show("l");return}return r.json().then(function(d){show("a");render(d)})}).catch(function(){})}
function tog(ch,on){pend[ch]={on:!on,t:Date.now()};if(last)render(last);
fx("/web/api/set",{ch:ch,on:!on}).then(function(r){if(!r.ok){delete pend[ch];msg("Couldn't reach the controller. Try again.");if(last)render(last)}}).catch(function(){delete pend[ch];msg("No connection.");if(last)render(last)})}
function out(){try{localStorage.removeItem("rxt")}catch(e){}fx("/web/logout",{}).then(function(){show("l")})}
$("go").onclick=function(){$("lerr").textContent="";fx("/web/login",{esp:$("esp").value,token:$("tok").value}).then(function(r){if(r.ok){$("tok").value="";load();sload();shload()}else{$("lerr").textContent=r.status===429?"Too many attempts. Try again in an hour.":"Wrong ID or token. Try again."}}).catch(function(){$("lerr").textContent="No connection."})};
$("tok").onkeydown=function(e){if(e.key==="Enter")$("go").click()};
var nmDirty=false;
function nrender(d){var b=$("nml"),ae=document.activeElement;if(nmDirty||(ae&&ae.tagName==="INPUT"&&b.contains(ae)))return;b.textContent="";
var r=document.createElement("div");r.className="row";var rl=document.createElement("span");rl.className="who";rl.textContent="Room";var ri=document.createElement("input");ri.id="nmroom";ri.maxLength=40;ri.value=d.room;r.appendChild(rl);r.appendChild(ri);b.appendChild(r);
d.devices.forEach(function(v){var q=document.createElement("div");q.className="row";var l=document.createElement("span");l.className="who";l.textContent="Switch "+v.ch;var i=document.createElement("input");i.className="nmi";i.maxLength=30;i.setAttribute("data-ch",String(v.ch));i.value=v.name;q.appendChild(l);q.appendChild(i);b.appendChild(q)});
b.oninput=function(){nmDirty=true;$("nmsv").disabled=false}}
$("nmsv").onclick=function(){var names={},ok=true,rm=$("nmroom").value.trim();
Array.prototype.forEach.call(document.querySelectorAll("#nml .nmi"),function(i){var t=i.value.trim();if(!t)ok=false;names[i.getAttribute("data-ch")]=t});
if(!rm||!ok){msg("Names cannot be empty.");return}
$("nmsv").disabled=true;
fx("/web/api/rename",{room:rm,names:names}).then(function(r){if(r.ok){nmDirty=false;$("nminfo").textContent="Saved. For Google Home say: Hey Google, sync my devices.";msg("Names saved.",true);load()}else{$("nmsv").disabled=false;msg("Could not save names.")}}).catch(function(){$("nmsv").disabled=false;msg("No connection.")})};
var aoDone=false,aoDirty=false;
function aoload(){if(aoDirty)return;fx("/web/api/autooff").then(function(r){return r.ok?r.json():null}).then(function(d){if(!d||aoDirty)return;var b=$("aol");b.textContent="";
if(!d.known){$("aoinfo").textContent="Waiting for the controller to report its auto-off settings. The controller needs the newest software.";$("aosv").disabled=true;return}
$("aoinfo").textContent="";
d.mins.forEach(function(m,i){var nm="Switch "+(i+1);if(last)last.devices.forEach(function(v){if(v.ch===i+1)nm=v.name});
var q=document.createElement("div");q.className="row";var l=document.createElement("span");l.className="who";l.textContent=nm;var n=document.createElement("input");n.className="aoi";n.type="number";n.min="0";n.max="1440";n.setAttribute("inputmode","numeric");n.value=String(m);var u=document.createElement("span");u.className="who";u.textContent="min";q.appendChild(l);q.appendChild(n);q.appendChild(u);b.appendChild(q)});
b.oninput=function(){aoDirty=true;$("aosv").disabled=false}}).catch(function(){})}
$("aosv").onclick=function(){var mins=[],ok=true;
Array.prototype.forEach.call(document.querySelectorAll("#aol .aoi"),function(i){var v=Number(i.value);if(i.value===""||!Number.isInteger(v)||v<0||v>1440)ok=false;mins.push(v)});
if(!ok){msg("Minutes must be 0 to 1440.");return}
$("aosv").disabled=true;
fx("/web/api/autooff",{mins:mins}).then(function(r){if(r.ok){aoDirty=false;$("aoinfo").textContent="Saved. The controller applies it right away.";msg("Auto-off saved.",true);setTimeout(aoload,3000)}else{$("aosv").disabled=false;msg("Could not save auto-off.")}}).catch(function(){$("aosv").disabled=false;msg("No connection.")})};
$("out1").onclick=out;$("out2").onclick=out;
$("soall").onclick=function(){if(!confirm("Sign out on all devices?"))return;fx("/web/api/signoutall",{}).then(function(r){if(r.ok){try{localStorage.removeItem("rxt")}catch(e){}show("l")}else msg("Could not sign out everywhere.")}).catch(function(){msg("No connection.")})};
function fillSel(d){var s=$("tch");if(s.options.length===d.devices.length)return;var cur=s.value;s.textContent="";d.devices.forEach(function(v){var o=document.createElement("option");o.value=v.ch;o.textContent=v.name;s.appendChild(o)});if(cur)s.value=cur}
function tget(){try{return JSON.parse(localStorage.getItem("rxt")||"{}")}catch(e){return {}}}
function tput(o){try{localStorage.setItem("rxt",JSON.stringify(o))}catch(e){}}
function tshow(){var o=tget(),now=Date.now(),t=[],ch;for(ch in o){if(o[ch].e>now){var nm=ch;if(last)last.devices.forEach(function(v){if(String(v.ch)===ch)nm=v.name});t.push(nm+" turns "+(o[ch].on?"ON":"OFF")+" at "+new Date(o[ch].e).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}))}}$("tinfo").textContent=t.length?"Set from this browser: "+t.join(", "):""}
function tsend(ch,sec,on){return fx("/web/api/timer",{ch:ch,sec:sec,on:on}).then(function(r){return r.ok})}
$("tgo").onclick=function(){var ch=parseInt($("tch").value,10),m=parseInt($("tmin").value,10),on=$("ton").value==="1";if(!(ch>0)||!(m>=1&&m<=1440)){msg("Enter 1 to 1440 minutes.");return}tsend(ch,m*60,on).then(function(ok){if(ok){var o=tget();o[ch]={e:Date.now()+m*60000,on:on};tput(o);tshow();msg("Timer sent to the controller.",true)}else msg("Couldn\u2019t send the timer. Try again.")}).catch(function(){msg("No connection.")})};
$("tcx").onclick=function(){var ch=parseInt($("tch").value,10);if(!(ch>0))return;tsend(ch,0,false).then(function(ok){if(ok){var o=tget();delete o[ch];tput(o);tshow();msg("Timer cancelled.",true)}else msg("Couldn\u2019t cancel. Try again.")}).catch(function(){msg("No connection.")})};
document.querySelectorAll(".c").forEach(function(b){b.onclick=function(){$("tmin").value=b.getAttribute("data-m")}});
tshow();
var sc=[],edit=false;
function sload(){return fx("/web/api/scenes").then(function(r){return r.ok?r.json():{scenes:[]}}).then(function(d){sc=d.scenes||[];srender()}).catch(function(){})}
function srender(){var b=$("scn");b.textContent="";var row=document.createElement("div");row.className="row";var ao=document.createElement("button");ao.className="go al";ao.textContent="All OFF";ao.onclick=function(){srun("alloff")};row.appendChild(ao);sc.forEach(function(s){var x=document.createElement("button");x.className="go sv";x.textContent=s.name;x.onclick=function(){srun(s.id)};row.appendChild(x)});b.appendChild(row);var ed=document.createElement("button");ed.className="c";ed.textContent="Edit scenes";ed.onclick=function(){edit=!edit;srender()};b.appendChild(ed);if(edit)sedit(b)}
function sedit(b){var d=last?last.devices:[];sc.forEach(function(s,i){var c=document.createElement("div");c.className="tm";var n=document.createElement("input");n.value=s.name;n.maxLength=24;n.placeholder="Scene name";n.oninput=function(){s.name=n.value};c.appendChild(n);d.forEach(function(v){var r=document.createElement("div");r.className="row";var l=document.createElement("span");l.textContent=v.name;var se=document.createElement("select");[["","Leave"],["1","ON"],["0","OFF"]].forEach(function(o){var op=document.createElement("option");op.value=o[0];op.textContent=o[1];se.appendChild(op)});var cur=s.acts[String(v.ch)];se.value=cur===1?"1":cur===0?"0":"";se.onchange=function(){if(se.value==="")delete s.acts[String(v.ch)];else s.acts[String(v.ch)]=parseInt(se.value,10)};r.appendChild(l);r.appendChild(se);c.appendChild(r)});var x=document.createElement("button");x.className="go cx";x.textContent="Delete scene";x.onclick=function(){sc.splice(i,1);srender()};c.appendChild(x);b.appendChild(c)});var ad=document.createElement("button");ad.className="c";ad.textContent="+ New scene";ad.onclick=function(){if(sc.length>=8){msg("Up to 8 scenes.");return}sc.push({id:"",name:"",acts:{}});srender()};b.appendChild(ad);var sv=document.createElement("button");sv.className="go tb";sv.textContent="Save scenes";sv.onclick=ssave;b.appendChild(sv)}
function ssave(){var bad=sc.some(function(s){return !s.name.trim()||!Object.keys(s.acts).length});if(bad){msg("Each scene needs a name and at least one device.");return}fx("/web/api/scenes",{scenes:sc}).then(function(r){return r.ok?r.json():null}).then(function(d){if(d){sc=d.scenes;edit=false;srender();msg("Scenes saved.",true)}else msg("Couldn\u2019t save. Try again.")}).catch(function(){msg("No connection.")})}
function srun(id){fx("/web/api/scene",{id:id}).then(function(r){msg(r.ok?"Scene done.":"Some devices didn\u2019t respond. Try again.",r.ok);if(r.ok)load()}).catch(function(){msg("No connection.")})}
var sh=[],shK=false,shBusy=false,shDays=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
function shp(n){return (n<10?"0":"")+n}
function shpar(t){var o=[];String(t||"").split(";").forEach(function(x){if(!x)return;var f=x.split(",");if(f.length!==5)return;var n=f.map(function(v){return parseInt(v,10)});if(n.some(function(v){return isNaN(v)}))return;o.push({h:n[0],m:n[1],d:n[2],ch:n[3],on:n[4]})});return o}
function shkey(r){return r.h+","+r.m+","+r.d+","+r.ch+","+r.on}
function shtxt(a){return a.map(shkey).join(";")+(a.length?";":"")}
function shnorm(t){return shpar(t).map(shkey).sort().join(";")}
function shinfo(t){$("shinfo").textContent=t}
function shbtn(){$("shsv").disabled=!shK||shBusy;$("shadd").disabled=!shK||shBusy}
function shdone(t){shBusy=false;shbtn();shinfo(t||"")}
function shrender(){var b=$("shl");b.textContent="";var dv=last?last.devices:[];
if(!shK){shinfo("The controller hasn\u2019t reported its list yet. Reconnect it or change a schedule in the app, then reload this page.");shbtn();return}
if(!sh.length){var e=document.createElement("div");e.className="who";e.textContent="No schedules yet.";b.appendChild(e)}
sh.forEach(function(r,i){var w=document.createElement("div");w.className="shr";
var ti=document.createElement("input");ti.type="time";ti.className="shti";ti.value=r.h===null?"":shp(r.h)+":"+shp(r.m);
ti.oninput=function(){var v=ti.value;if(/^\d\d:\d\d$/.test(v)){r.h=parseInt(v.slice(0,2),10);r.m=parseInt(v.slice(3),10)}else{r.h=null;r.m=null}};
var se=document.createElement("select");se.className="shdv";var has=false;
dv.forEach(function(v){var o=document.createElement("option");o.value=v.ch;o.textContent=v.name;se.appendChild(o);if(String(v.ch)===String(r.ch))has=true});
if(!has){var o2=document.createElement("option");o2.value=r.ch;o2.textContent="Channel "+r.ch;se.appendChild(o2)}
se.value=String(r.ch);se.onchange=function(){r.ch=parseInt(se.value,10)};
var ac=document.createElement("select");ac.className="shon";[["0","Turn OFF"],["1","Turn ON"]].forEach(function(o){var op=document.createElement("option");op.value=o[0];op.textContent=o[1];ac.appendChild(op)});
ac.value=String(r.on);ac.onchange=function(){r.on=parseInt(ac.value,10)};
var x=document.createElement("button");x.className="shx";x.textContent="\u00d7";x.setAttribute("aria-label","Delete schedule");x.onclick=function(){sh.splice(i,1);shrender()};
var d=document.createElement("div");d.className="shd";
shDays.forEach(function(n,j){var c=document.createElement("button");c.className="dy"+(r.d&(1<<j)?" o":"");c.textContent=n;c.onclick=function(){r.d^=(1<<j);c.className="dy"+(r.d&(1<<j)?" o":"")};d.appendChild(c)});
w.appendChild(ti);w.appendChild(se);w.appendChild(ac);w.appendChild(x);w.appendChild(d);b.appendChild(w)});
shbtn()}
function shload(){return (last?Promise.resolve():load()).then(function(){return fx("/web/api/sched")}).then(function(r){return r.ok?r.json():null}).then(function(d){shK=!!(d&&d.known);sh=shK?shpar(d.text):[];shinfo("");shrender()}).catch(function(){})}
function shpoll(want,n){fx("/web/api/sched").then(function(r){return r.ok?r.json():null}).then(function(d){
if(d&&d.known&&shnorm(d.text)===want){shdone("Controller confirmed.");msg("Schedules saved.",true);return}
if(n>=10){shdone("Sent. The controller hasn\u2019t confirmed yet. Reload this page in a minute to check.");return}
setTimeout(function(){shpoll(want,n+1)},3000)}).catch(function(){if(n>=10){shdone("No connection.");return}setTimeout(function(){shpoll(want,n+1)},3000)})}
$("shadd").onclick=function(){if(sh.length>=20){msg("Up to 20 schedules.");return}var dv=last?last.devices:[];if(!dv.length){msg("No devices yet.");return}sh.push({h:7,m:0,d:127,ch:dv[0].ch,on:0});shrender()};
$("shsv").onclick=function(){for(var i=0;i<sh.length;i++){var q=sh[i];if(q.h===null||q.m===null||!(q.d>0)){msg("Each schedule needs a time and at least one day.");return}}
var t=shtxt(sh);shBusy=true;shbtn();shinfo("Sending\u2026");
fx("/web/api/sched",{text:t}).then(function(r){
if(r.status===400){shdone("");msg("Couldn\u2019t save. Check the times, days and devices.");return}
if(!r.ok){shdone("");msg("Couldn\u2019t reach the controller. Try again.");return}
shinfo("Sent. Waiting for the controller\u2026");shpoll(shnorm(t),0)}).catch(function(){shdone("");msg("No connection.")})};
sload();shload();
setInterval(function(){if(!document.hidden&&!$("app").hidden)load()},8000);
load()})();
</script></body></html>`;
