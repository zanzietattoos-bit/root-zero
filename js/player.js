/* ROOT//ZERO — 404: NO WITNESSES · offline player. No network requests; works from file://. */
(function(){
"use strict";
var ALBUM = {"artist": "ROOT//ZERO", "album": "404: NO WITNESSES", "total_s": 2290.81, "tracks": [{"n": 1, "title": "BOOT SEQUENCE (RICO.EXE)", "identity": "Cinematic interrogation introduction", "file": "audio/01_BOOT_SEQUENCE.mp3", "duration": 80.93, "clip_id": "7fd5fc27-d7d9-42f1-8ec0-112afe4f45fa", "source_url": "https://suno.com/song/7fd5fc27-d7d9-42f1-8ec0-112afe4f45fa", "reason": "Short spoken cold-open (1:21) chosen as the intro: highest machine score of the 4 takes (78.7), clearest speech (80% of vocal chunks transcribed), least limiting, natural ending; its 'for the tape… Exhibit 1A cassette' interrogation suits a cinematic opener. Both full 3:2x songs are kept as alternates.", "flags": "Intro choice is a judgement call: the two full-length takes (with the 'boot sequence' hook) are in alternates/ if Rook wants a full song as track 1.", "loudness": "-11.6 LUFS / -1.4 dBTP (MP3); source -15.4 LUFS / -3.4 dBTP", "alternates": []}, {"n": 2, "title": "SUDO MAKE ME RICH", "identity": "Cyber-gangster lead single", "file": "audio/02_SUDO_MAKE_ME_RICH.mp3", "duration": 188.02, "clip_id": "c9aecbab-a8c9-4e97-8f57-4b92d562f0fa", "source_url": "https://suno.com/song/c9aecbab-a8c9-4e97-8f57-4b92d562f0fa", "reason": "Higher intelligibility (62% vs 50%), more title-concept hits, best voice match of the pair, ~2.6 dB less limiting needed (83.9 vs 77.1).", "flags": "", "loudness": "-11.6 LUFS / -1.2 dBTP (MP3); source -15.9 LUFS / -3.0 dBTP", "alternates": []}, {"n": 3, "title": "CTRL+ALT+HOMICIDE", "identity": "Aggressive technical boom bap", "file": "audio/03_CTRL_ALT_HOMICIDE.mp3", "duration": 200.93, "clip_id": "49ebd867-2c9c-4029-b117-b161e4e3f829", "source_url": "https://suno.com/song/49ebd867-2c9c-4029-b117-b161e4e3f829", "reason": "Stronger ROOT//ZERO voice match (ECAPA z +1.04 vs +0.20) and far clearer vocal (42% vs 14% intelligible chunks); scored 72.8 vs 70.4 even after an end-cut penalty.", "flags": "Beat stops dead in the final ~50 ms (no fade, vocals already finished) — could be a deliberate hard cut or a generation cut-off; needs a human ear. Alternate 71b07368 ends with a clean decay.", "loudness": "-11.6 LUFS / -1.1 dBTP (MP3); source -15.8 LUFS / -1.6 dBTP", "alternates": []}, {"n": 4, "title": "CHROME HEARTS / COLD STORAGE", "identity": "Luxury, fashion, icy arrogance", "file": "audio/04_CHROME_HEARTS_COLD_STORAGE.mp3", "duration": 227.06, "clip_id": "96e47b15-df45-40a2-be39-a2efa07a006e", "source_url": "https://suno.com/song/96e47b15-df45-40a2-be39-a2efa07a006e", "reason": "Clear winner (79.1 vs 63.5): alternate 413c460c is the weakest voice match on the album (ECAPA z -1.33) and almost unintelligible to the transcriber.", "flags": "Voice outlier: alternate 413c460c (not used).", "loudness": "-11.6 LUFS / -1.2 dBTP (MP3); source -15.9 LUFS / -2.5 dBTP", "alternates": []}, {"n": 5, "title": "JPEG OF A BODY", "identity": "Glitched noir crime mystery", "file": "audio/05_JPEG_OF_A_BODY.mp3", "duration": 215.98, "clip_id": "e9868aa2-c8c8-4a13-934c-2f18f7ce24c4", "source_url": "https://suno.com/song/e9868aa2-c8c8-4a13-934c-2f18f7ce24c4", "reason": "Better intelligibility (71% vs 63%), better voice match, clean fade-out (81.6 vs 76.4).", "flags": "Alternate 687a23f2 still has vocals in its last second and only a partial fade (possible cut-off).", "loudness": "-11.5 LUFS / -1.1 dBTP (MP3); source -16.1 LUFS / -3.2 dBTP", "alternates": []}, {"n": 6, "title": "GRAILED AT GUNPOINT", "identity": "Rare sneakers and resale-market comedy", "file": "audio/06_GRAILED_AT_GUNPOINT.mp3", "duration": 221.4, "clip_id": "8fcf25b2-2ee8-40cc-953e-71ce1dded848", "source_url": "https://suno.com/song/8fcf25b2-2ee8-40cc-953e-71ce1dded848", "reason": "Narrow win (81.9 vs 80.7): clearer delivery (67% vs 53%) with equal voice match; both takes are complete with clean endings.", "flags": "Clip-ID uncertainty: both takes are 3:41, so the download log mapped IDs by download order only. The two WAVs are verified to be different recordings, but which Suno ID each belongs to is UNKNOWN (could be swapped).", "loudness": "-11.6 LUFS / -1.0 dBTP (MP3); source -15.9 LUFS / -2.3 dBTP", "alternates": []}, {"n": 7, "title": "THE ROOT USER", "identity": "Technical lyrical centrepiece", "file": "audio/07_THE_ROOT_USER.mp3", "duration": 254.04, "clip_id": "da6232a1-32d1-465e-929e-b7f96a364cec", "source_url": "https://suno.com/song/da6232a1-32d1-465e-929e-b7f96a364cec", "reason": "Very close pair (78.1 vs 77.4); da6232a1 has the better voice match (ECAPA z +0.59 vs +0.24) and wider dynamics.", "flags": "Close call — worth an A/B ear check against 7a302d05.", "loudness": "-11.7 LUFS / -1.5 dBTP (MP3); source -15.5 LUFS / -1.4 dBTP", "alternates": []}, {"n": 8, "title": "404: NO WITNESSES", "identity": "Dark cinematic title track", "file": "audio/08_404_NO_WITNESSES.mp3", "duration": 262.8, "clip_id": "54696ebf-37e5-49bb-801d-5ed150396d65", "source_url": "https://suno.com/song/54696ebf-37e5-49bb-801d-5ed150396d65", "reason": "Highest score on the album (85.0 vs 75.4): best voice match, clearest vocal (73% vs 56%), longer full arrangement with a clean fade.", "flags": "", "loudness": "-11.6 LUFS / -1.2 dBTP (MP3); source -15.6 LUFS / -2.3 dBTP", "alternates": []}, {"n": 9, "title": "BITCRUSHED BENJAMINS", "identity": "Financial flexing, three beat switches", "file": "audio/09_BITCRUSHED_BENJAMINS.mp3", "duration": 125.3, "clip_id": "9a98e4dc-af9b-4c8a-ac7d-1a4d61a15d1a", "source_url": "https://suno.com/song/9a98e4dc-af9b-4c8a-ac7d-1a4d61a15d1a", "reason": "Clearer vocal and stronger money/bit concept (73.7 vs 71.0).", "flags": "Short (2:05). Machine analysis could NOT confirm three beat switches in either take: 9a98e4dc holds ~96 BPM with section changes near 0:39, 1:14 and 1:55; ace5c435 shows one tempo shift (~1:00-1:40). Vocals stop at ~1:35, then an outro to 2:05 that fades naturally.", "loudness": "-11.6 LUFS / -1.1 dBTP (MP3); source -15.0 LUFS / -2.0 dBTP", "alternates": []}, {"n": 10, "title": "[REDACTED] INTERLUDE", "identity": "Corrupted courtroom transcript", "file": "audio/10_REDACTED_INTERLUDE.mp3", "duration": 68.26, "clip_id": "23972a17-8f17-4379-8def-b022f3b1286c", "source_url": "https://suno.com/song/23972a17-8f17-4379-8def-b022f3b1286c", "reason": "Fuller courtroom read ('Page 9, the witness placed his hand… ask the record to reflect') with spoken parts running to 0:59 vs 0:39 (74.5 vs 70.0).", "flags": "Both takes differ from the album voice (ECAPA z about -2.3/-3.6) — expected for a courtroom/other-speaker interlude, not treated as a fault.", "loudness": "-11.6 LUFS / -1.4 dBTP (MP3); source -16.3 LUFS / -3.9 dBTP", "alternates": []}, {"n": 11, "title": "SIX FIGURES / NO FIGURE", "identity": "Money, fashion and relationships", "file": "audio/11_SIX_FIGURES_NO_FIGURE.mp3", "duration": 102.05, "clip_id": "16925a6a-0cab-4d24-8e09-eaccc135032d", "source_url": "https://suno.com/song/16925a6a-0cab-4d24-8e09-eaccc135032d", "reason": "Clearer delivery (83% vs 60%) and the full tailor/alterations story (84.8 vs 82.0).", "flags": "Short (1:42); ends with a natural fade.", "loudness": "-11.5 LUFS / -1.3 dBTP (MP3); source -15.9 LUFS / -3.3 dBTP", "alternates": []}, {"n": 12, "title": "LOYALTY IS READ-ONLY", "identity": "Dark, serious loyalty record", "file": "audio/12_LOYALTY_IS_READ_ONLY.mp3", "duration": 140.5, "clip_id": "635a141e-6075-4f4e-848f-296a1d52e049", "source_url": "https://suno.com/song/635a141e-6075-4f4e-848f-296a1d52e049", "reason": "Every vocal chunk transcribed (100% vs 67%), longer take, least limiting needed (84.5 vs 77.4).", "flags": "Short (2:20); ends with a natural fade.", "loudness": "-11.5 LUFS / -1.3 dBTP (MP3); source -15.7 LUFS / -3.6 dBTP", "alternates": []}, {"n": 13, "title": "GODMODE IN TIMBERLANDS", "identity": "Aggressive posse-cut energy", "file": "audio/13_GODMODE_IN_TIMBERLANDS.mp3", "duration": 84.12, "clip_id": "485c7d92-4022-4510-be8f-07355ab03905", "source_url": "https://suno.com/song/485c7d92-4022-4510-be8f-07355ab03905", "reason": "Much clearer call-and-response ('Who's on the door? Me…', 83% vs 50%) with equal voice match (81.7 vs 76.4).", "flags": "Shortest song (1:24); ends with a decay, not a hard cut. Alternate 2ab67262 has vocals right up to its last second.", "loudness": "-11.6 LUFS / -1.0 dBTP (MP3); source -16.5 LUFS / -2.3 dBTP", "alternates": []}, {"n": 14, "title": "EXIT CODE 0", "identity": "Final confession/system collapse", "file": "audio/14_EXIT_CODE_ZERO.mp3", "duration": 119.42, "clip_id": "71dc1473-6271-48af-99b3-12b973da04c1", "source_url": "https://suno.com/song/71dc1473-6271-48af-99b3-12b973da04c1", "reason": "Longer, fuller confession (75% vs 40% intelligible) and a natural ending (79.9 vs 77.6).", "flags": "Short (1:59); vocals end ~1:42, then a tail that fades out.", "loudness": "-11.6 LUFS / -1.2 dBTP (MP3); source -16.0 LUFS / -3.3 dBTP", "alternates": []}]};
var TRACKS = ALBUM.tracks;
var $ = function(id){return document.getElementById(id);};
var audio=$("audio"), list=$("tracklist"), playBtn=$("playBtn"), seek=$("seek"), vol=$("volume"), muteBtn=$("muteBtn");
var cur=-1, seeking=false, errTimer=null;

function fmt(s){ if(!isFinite(s)||s<0) s=0; s=Math.floor(s); var h=Math.floor(s/3600), m=Math.floor(s%3600/60), x=s%60;
  return (h? h+":"+(m<10?"0":"") : "")+m+":"+(x<10?"0":"")+x; }
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];});}

$("trackCount").textContent = TRACKS.length+" TRACKS";
$("totalTime").textContent = fmt(TRACKS.reduce(function(a,t){return a+t.duration;},0));

TRACKS.forEach(function(t,i){
  var li=document.createElement("li"); li.className="tr"; li.id="tr"+(i+1);
  var info = '<dl>'+
    '<dt>PRODUCTION ID</dt><dd>'+esc(t.identity)+'</dd>'+
    '<dt>WINNING TAKE</dt><dd>'+esc(t.clip_id)+'</dd>'+
    '<dt>SOURCE</dt><dd>'+esc(t.source_url)+'</dd>'+
    '<dt>SELECTION</dt><dd>'+esc(t.reason)+'</dd>'+
    '<dt>LOUDNESS</dt><dd>'+esc(t.loudness)+'</dd>'+
    (t.flags? '<dt>FLAGS</dt><dd>'+esc(t.flags)+'</dd>':'')+
    (t.alternates&&t.alternates.length? '<dt>ALTERNATES</dt><dd>'+t.alternates.map(function(a){return '<a href="'+esc(a.file)+'" download>'+esc(a.label)+'</a>';}).join(" · ")+'</dd>':'')+
    '</dl>';
  li.innerHTML =
    '<div class="row">'+
      '<span class="num">'+(i<9?"0":"")+(i+1)+'</span>'+
      '<button type="button" class="pbtn" aria-label="Play '+esc(t.title)+'">\u25B6\uFE0E</button>'+
      '<div class="ttl"><div class="t"><span>'+esc(t.title)+'</span><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span></div><div class="s">'+esc(t.identity)+'</div></div>'+
      '<span class="dur">'+fmt(t.duration)+'</span>'+
      '<span class="acts"><a class="lnk dl" href="'+esc(t.file)+'" download aria-label="Download '+esc(t.title)+' MP3">↓ MP3</a>'+
      '<button type="button" class="lnk inf" aria-expanded="false" aria-controls="info'+(i+1)+'">INFO</button></span>'+
    '</div>'+
    '<div class="info" id="info'+(i+1)+'">'+info+'</div>';
  li.querySelector(".pbtn").addEventListener("click",function(){ if(cur===i){toggle();} else {load(i,true);} });
  var ib=li.querySelector(".inf");
  ib.addEventListener("click",function(){ var d=$("info"+(i+1)); var o=d.classList.toggle("open"); ib.setAttribute("aria-expanded",o?"true":"false"); });
  list.appendChild(li);
});

function rows(){return list.querySelectorAll(".tr");}
function setStatus(m){ $("status").textContent=m||""; }
function load(i,play){
  if(i<0||i>=TRACKS.length) return;
  clearTimeout(errTimer); setStatus("");
  cur=i; var t=TRACKS[i];
  audio.src=t.file; audio.load();
  $("npTitle").textContent=t.title; $("npLabel").textContent="ITEM "+(i<9?"0":"")+(i+1)+" / "+TRACKS.length;
  $("durTime").textContent=fmt(t.duration);
  document.title=t.title+" — ROOT//ZERO";
  sync();
  if(play){ var p=audio.play(); if(p&&p.catch) p.catch(function(e){ if(e&&e.name==="NotAllowedError"&&!audio.error) setStatus("Playback blocked by the browser — press play."); sync(); }); }
}
function toggle(){ if(cur<0){load(0,true);return;} if(audio.paused){ var p=audio.play(); if(p&&p.catch)p.catch(function(){}); } else audio.pause(); }
function next(auto){ if(cur<TRACKS.length-1) load(cur+1,true); else if(auto){ audio.pause(); setStatus(""); $("npLabel").textContent="EXIT CODE 0 · END OF ALBUM"; sync(); } }
function prev(){ if(audio.currentTime>3&&cur>=0){audio.currentTime=0;return;} if(cur>0) load(cur-1,true); else if(cur===0) audio.currentTime=0; }
function sync(){
  var r=rows(), playing=!audio.paused&&!audio.ended;
  for(var k=0;k<r.length;k++){ var on=(k===cur); r[k].classList.toggle("playing",on&&playing); r[k].classList.toggle("current",on);
    var b=r[k].querySelector(".pbtn"); b.textContent=(on&&playing)?"❚❚":"\u25B6\uFE0E"; b.setAttribute("aria-label",((on&&playing)?"Pause ":"Play ")+TRACKS[k].title);
    if(on) r[k].setAttribute("aria-current","true"); else r[k].removeAttribute("aria-current"); }
  playBtn.textContent=playing?"❚❚":"\u25B6\uFE0E"; playBtn.setAttribute("aria-label",playing?"Pause":"Play");
}
function paint(el){ var p=(el.value-el.min)/(el.max-el.min)*100; el.style.setProperty("--p",p+"%"); }

audio.addEventListener("play",sync); audio.addEventListener("pause",sync);
audio.addEventListener("ended",function(){ next(true); });
audio.addEventListener("loadedmetadata",function(){ $("durTime").textContent=fmt(audio.duration); });
audio.addEventListener("timeupdate",function(){
  if(seeking) return; var d=audio.duration||TRACKS[cur]&&TRACKS[cur].duration||0;
  $("curTime").textContent=fmt(audio.currentTime); seek.value=d?Math.round(audio.currentTime/d*1000):0; paint(seek);
});
audio.addEventListener("error",function(){
  if(cur<0) return; var t=TRACKS[cur]; rows()[cur].classList.add("err");
  setStatus("FILE ERROR: could not load "+t.file+" — skipping."); sync();
  if(cur<TRACKS.length-1){ errTimer=setTimeout(function(){ next(true); },2500); }
});
seek.addEventListener("input",function(){ seeking=true; paint(seek); var d=audio.duration||0; $("curTime").textContent=fmt(seek.value/1000*d); });
seek.addEventListener("change",function(){ var d=audio.duration||0; if(d) audio.currentTime=seek.value/1000*d; seeking=false; });
vol.addEventListener("input",function(){ audio.volume=vol.value/100; if(audio.muted&&vol.value>0){audio.muted=false;} paint(vol); muteSync(); });
function muteSync(){ muteBtn.setAttribute("aria-pressed",audio.muted?"true":"false"); muteBtn.textContent=audio.muted?"MUTED":"VOL"; muteBtn.setAttribute("aria-label",audio.muted?"Unmute":"Mute"); }
muteBtn.addEventListener("click",function(){ audio.muted=!audio.muted; muteSync(); });
playBtn.addEventListener("click",toggle);
$("prevBtn").addEventListener("click",prev);
$("nextBtn").addEventListener("click",function(){ if(cur<0) load(0,true); else next(false); });
$("playAlbum").addEventListener("click",function(){ load(0,true); });
audio.volume=vol.value/100; paint(vol); paint(seek);

document.addEventListener("keydown",function(e){
  if(document.documentElement.classList.contains("locked")) return;
  if(e.ctrlKey||e.metaKey||e.altKey) return;
  var tg=e.target, tag=tg&&tg.tagName;
  if(tag==="INPUT"&&tg.type==="range"&&(e.key.indexOf("Arrow")===0)) return; // let sliders handle arrows
  if(tag==="TEXTAREA"||(tag==="INPUT"&&tg.type!=="range")) return;
  var k=e.key;
  if(k===" "||k==="k"||k==="K"){ if(tag==="BUTTON"||tag==="A") { if(k===" ") return; } e.preventDefault(); toggle(); }
  else if(k==="ArrowRight"){ if(cur>=0){ e.preventDefault(); audio.currentTime=Math.min((audio.duration||0)-0.1,audio.currentTime+5);} }
  else if(k==="ArrowLeft"){ if(cur>=0){ e.preventDefault(); audio.currentTime=Math.max(0,audio.currentTime-5);} }
  else if(k==="n"||k==="N"){ e.preventDefault(); if(cur<0) load(0,true); else next(false); }
  else if(k==="p"||k==="P"){ e.preventDefault(); prev(); }
  else if(k==="m"||k==="M"){ e.preventDefault(); audio.muted=!audio.muted; muteSync(); }
  else if(k==="ArrowUp"){ e.preventDefault(); vol.value=Math.min(100,+vol.value+5); vol.dispatchEvent(new Event("input")); }
  else if(k==="ArrowDown"){ e.preventDefault(); vol.value=Math.max(0,+vol.value-5); vol.dispatchEvent(new Event("input")); }
});
window.RZ={audio:audio,load:load,next:next,prev:prev,toggle:toggle,tracks:TRACKS,current:function(){return cur;}};
})();
