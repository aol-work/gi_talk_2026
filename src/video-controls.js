import { mountYouTube } from './youtube.js';
import { videoText } from './texts.js';
import { formatText } from './text-utils.js';

export function mountVideoControls(frame, media, onTime = () => {}) {
  if(media.id) return mountYouTube(frame,media,onTime);
  const video=document.createElement('video');
  video.src=media.src;video.poster=media.poster;video.preload='metadata';video.playsInline=true;
  video.setAttribute('aria-label',media.title);video.tabIndex=-1;
  frame.replaceChildren(video);
  const preview=document.createElement('button');preview.className='local-video-preview';preview.textContent=media.prompt;preview.setAttribute('aria-label',formatText(videoText.playLabel,{title:media.title}));frame.append(preview);
  const controls=document.createElement('div');controls.className='video-controls';
  const toggle=document.createElement('button'),stop=document.createElement('button'),mute=document.createElement('button');
  const status=document.createElement('span');status.setAttribute('role','status');
  stop.textContent=videoText.stop;controls.append(toggle,stop,mute,status);frame.after(controls);
  let ended=false,cueTriggered=false;
  function updateLabels(){toggle.textContent=ended?videoText.replay:video.paused?videoText.play:videoText.pause;mute.textContent=video.muted?videoText.unmute:videoText.mute;}
  async function togglePlayback(){
    if(!video.paused){video.pause();return;}
    if(ended){video.currentTime=0;ended=false;cueTriggered=false;onTime(0,null,'reset');}
    try{await video.play();status.textContent='';}catch{status.textContent=videoText.autoplayBlocked;updateLabels();}
  }
  function reset(){video.pause();video.currentTime=0;preview.hidden=false;ended=false;cueTriggered=false;onTime(0,null,'reset');status.textContent='';updateLabels();}
  function toggleMute(){video.muted=!video.muted;updateLabels();}
  video.addEventListener('play',()=>{preview.hidden=true;onTime(video.currentTime,null,1);updateLabels();});
  video.addEventListener('pause',()=>{onTime(video.currentTime,null,2);updateLabels();});
  video.addEventListener('timeupdate',()=>{
    if(Number.isFinite(media.fallAt)&&!cueTriggered&&video.currentTime>=media.fallAt){cueTriggered=true;onTime(video.currentTime,media.fallAt,'fall');}
    if(Number.isFinite(media.end)&&video.currentTime>=media.end){video.pause();ended=true;updateLabels();onTime(video.currentTime,null,0);}
  });
  video.addEventListener('ended',()=>{ended=true;updateLabels();onTime(video.currentTime,null,0);});
  video.addEventListener('error',()=>{status.textContent=videoText.error;});
  video.addEventListener('click',togglePlayback);preview.onclick=togglePlayback;
  toggle.setAttribute('aria-label',formatText(videoText.playLabel,{title:media.title}));
  toggle.onclick=togglePlayback;stop.onclick=reset;mute.onclick=toggleMute;updateLabels();
  return {togglePlayback,pause(){video.pause();},stop:reset,toggleMute,cueFall(){onTime(video.currentTime,null,'fall');},destroy(){video.pause();video.removeAttribute('src');video.load();controls.remove();}};
}
