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
</style></head><body>
<div id="login" hidden><div class="box"><div class="logo" style="color:var(--tx)">Relay<b style="color:#12A150">X</b></div><div class="sub" style="color:#12A150">HOME AUTOMATION</div>
<input id="esp" placeholder="Controller ID" autocomplete="username"><input id="tok" type="password" placeholder="Controller token" autocomplete="current-password">
<button class="go" id="go">Sign in</button><div class="msg" id="lerr"></div><div class="who">You stay signed in on this device for 90 days.</div></div></div>
<div id="app" class="app" hidden>
<aside class="side"><div class="logo">Relay<b>X</b></div><div class="sub">HOME AUTOMATION</div><div class="nav">Home</div><button class="out" id="out1">Sign out</button></aside>
<div class="col"><header class="top"><div class="logo">Relay<b>X</b></div><button class="out" id="out2">Sign out</button></header>
<main class="main"><h1 id="room"></h1><div class="who" id="who"></div>
<div class="stats"><div class="st g"><b id="s1">0</b><span>Devices</span></div><div class="st bl"><b>1</b><span>Rooms</span></div><div class="st am"><b id="s2">0</b><span>ON now</span></div><div class="st vi"><b id="s3"></b><span>Access</span></div></div>
<div class="tiles" id="tiles"></div><div class="msg" id="msg"></div></main></div></div>
<script>
(function(){
var $=function(i){return document.getElementById(i)},pend={},last=null;
var P={bulb:"M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",plug:"M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0V7zM12 16v6",fan:"M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4M12 10c0-4 1-7 4-7s2 5-4 7M14 12c4 0 7 1 7 4s-5 2-7-4M12 14c0 4-1 7-4 7s-2-5 4-7M10 12c-4 0-7-1-7-4s5-2 7 4",tv:"M5 5h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM8 21h8",sw:"M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM12 7v4"};
function kind(t){t=t.toLowerCase();return t.indexOf("light")>=0?"bulb":t.indexOf("fan")>=0?"fan":t.indexOf("outlet")>=0?"plug":t.indexOf("tv")>=0?"tv":"sw"}
function svg(k){return '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+P[k]+'"/></svg>'}
function show(w){$("login").hidden=w!=="l";$("app").hidden=w!=="a"}
function fx(p,body){var o={credentials:"same-origin",headers:{"content-type":"application/json","x-rx":"1"}};if(body){o.method="POST";o.body=JSON.stringify(body)}return fetch(p,o)}
function msg(t){var e=$("msg");e.textContent=t;setTimeout(function(){e.textContent=""},4000)}
function render(d){
last=d;$("room").textContent=d.room;var who=d.owner?"Owner":"Home";$("who").textContent="Signed in as "+who;$("s3").textContent=who;
var n=0,box=$("tiles");box.textContent="";
d.devices.forEach(function(v){var on=v.on,q=pend[v.ch];if(q&&Date.now()-q.t<8000)on=q.on;if(on)n++;
var b=document.createElement("button");b.className="t"+(on?" on":"");b.innerHTML=svg(kind(v.type));
var a=document.createElement("div");a.className="n";a.textContent=v.name;
var s=document.createElement("div");s.className="s";s.textContent=on?"ON":"OFF";
b.appendChild(a);b.appendChild(s);b.onclick=function(){tog(v.ch,on)};box.appendChild(b)});
$("s1").textContent=d.devices.length;$("s2").textContent=n}
function load(){return fx("/web/api/state").then(function(r){if(r.status===401){show("l");return}return r.json().then(function(d){show("a");render(d)})}).catch(function(){})}
function tog(ch,on){pend[ch]={on:!on,t:Date.now()};if(last)render(last);
fx("/web/api/set",{ch:ch,on:!on}).then(function(r){if(!r.ok){delete pend[ch];msg("Couldn't reach the controller. Try again.");if(last)render(last)}}).catch(function(){delete pend[ch];msg("No connection.");if(last)render(last)})}
function out(){fx("/web/logout",{}).then(function(){show("l")})}
$("go").onclick=function(){$("lerr").textContent="";fx("/web/login",{esp:$("esp").value,token:$("tok").value}).then(function(r){if(r.ok){$("tok").value="";load()}else{$("lerr").textContent=r.status===429?"Too many attempts. Try again in an hour.":"Wrong ID or token. Try again."}}).catch(function(){$("lerr").textContent="No connection."})};
$("tok").onkeydown=function(e){if(e.key==="Enter")$("go").click()};
$("out1").onclick=out;$("out2").onclick=out;
setInterval(function(){if(!document.hidden&&!$("app").hidden)load()},8000);
load()})();
</script></body></html>`;
