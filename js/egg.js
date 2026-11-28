/* Easter-egg gate for ROOT//ZERO. Local only: no network requests. */
(function(){
"use strict";
var html=document.documentElement, gate=document.getElementById("gate");
if(!gate) return;
var KEY="rz_unlocked", busy=false, PLAYER_TITLE="ROOT//ZERO \u2014 404: NO WITNESSES", FAV="artwork/cover_web.jpg";
var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function remember(){ try{ sessionStorage.setItem(KEY,"1"); }catch(e){} }
function reveal(startPlay){
  html.classList.remove("locked"); gate.classList.remove("glitch","fade","fit");
  document.title=PLAYER_TITLE;
  var ic=document.getElementById("favicon"); if(ic) ic.setAttribute("href",FAV);
  window.scrollTo(0,0);
  if(startPlay&&window.RZ){ try{ window.RZ.load(0,true); }catch(e){} }
}
var CH="#%&@$01!?/\\<>_|X";
function scramble(el,target,done){
  var n=0,steps=9;
  var t=setInterval(function(){
    n++; var out="";
    for(var i=0;i<target.length;i++){ var p=(n/steps); out+= (target[i]===" "||Math.random()<p)?target[i]:CH.charAt(Math.floor(Math.random()*CH.length)); }
    el.textContent=out;
    if(n>=steps){ clearInterval(t); el.textContent=target; done(); }
  },60);
}
function unlock(how){
  if(busy||!html.classList.contains("locked")) return; busy=true; remember();
  var play=(how==="tap"||how==="type");
  if(reduce){ gate.classList.add("fade"); setTimeout(function(){ reveal(play); busy=false; },350); return; }
  var h1=gate.querySelector("h1"); gate.classList.add("glitch","fit");
  scramble(h1,"NO WITNESSES",function(){
    setTimeout(function(){ gate.classList.add("fade"); setTimeout(function(){ reveal(play); busy=false; },350); },120);
  });
}
// 1) type "witness"
var buf="";
document.addEventListener("keydown",function(e){
  if(!html.classList.contains("locked")||e.ctrlKey||e.metaKey||e.altKey||!e.key||e.key.length!==1) return;
  buf=(buf+e.key.toLowerCase()).slice(-7);
  if(buf==="witness"){ buf=""; unlock("type"); }
});
// 2) tap 4, 0, 4
var seq=["4","0","4"], idx=0, idle=null;
Array.prototype.forEach.call(gate.querySelectorAll(".d"),function(d){
  d.addEventListener("click",function(ev){
    ev.preventDefault(); var v=d.getAttribute("data-d");
    if(v===seq[idx]) idx++; else idx=(v===seq[0])?1:0;
    clearTimeout(idle); idle=setTimeout(function(){ idx=0; },5000);
    if(idx===seq.length){ idx=0; unlock("tap"); }
  });
});
// 3) #nowitnesses
function hashCheck(){ if((location.hash||"").toLowerCase()==="#nowitnesses") unlock("hash"); }
window.addEventListener("hashchange",hashCheck); hashCheck();
})();
