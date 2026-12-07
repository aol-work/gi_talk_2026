// YouTube wird erst nach einer bewussten Wiedergabeaktion geladen.
// Der Original-Link bleibt auch bei gesperrten Einbettungen erreichbar.
export function mountYouTube(frame, media, onTime = () => {}) {
  const origin = 'https://www.youtube-nocookie.com';
  const preview = document.createElement('button');
  preview.className = 'local-video-preview';
  preview.textContent = `${media.prompt} · Video laden (YouTube)`;
  const link = document.createElement('a');
  link.href = media.url; link.target = '_blank'; link.rel = 'noreferrer';
  link.textContent = 'Originalvideo auf YouTube öffnen'; link.className = 'external-media-link';
  frame.replaceChildren(preview);
  frame.after(link);
  let iframe = null, paused = true, muted = false;
  function command(func, args = []) {
    iframe?.contentWindow?.postMessage(JSON.stringify({event:'command',func,args}), origin);
  }
  function togglePlayback() {
    if (!iframe) {
      iframe = document.createElement('iframe');
      const params = new URLSearchParams({autoplay:'1',enablejsapi:'1',playsinline:'1',end:String(media.end),origin:location.origin});
      iframe.src = `${origin}/embed/${encodeURIComponent(media.id)}?${params}`;
      iframe.title = media.title; iframe.allow = 'autoplay; encrypted-media; fullscreen';
      iframe.allowFullscreen = true;
      iframe.addEventListener('load', () => iframe?.contentWindow?.postMessage(JSON.stringify({event:'listening'}), origin));
      preview.hidden = true; frame.append(iframe); paused = false;
    } else { command(paused ? 'playVideo' : 'pauseVideo'); paused = !paused; }
  }
  function pause() { command('pauseVideo'); paused = true; }
  function stop() {
    iframe?.remove(); iframe = null; paused = true; preview.hidden = false;
    onTime(0,null,'reset');
  }
  function receive(event) {
    if(event.origin !== origin || !iframe || event.source !== iframe.contentWindow) return;
    let data; try { data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data; } catch { return; }
    const state = data?.event === 'onStateChange' ? data.info : data?.info?.playerState;
    if (![0,1,2].includes(state)) return;
    paused = state !== 1; onTime(data?.info?.currentTime ?? 0,null,state);
  }
  window.addEventListener('message',receive);
  preview.onclick = togglePlayback;
  return {togglePlayback,pause,stop,toggleMute(){muted=!muted;command(muted?'mute':'unMute');},cueFall(){onTime(0,null,'fall');},destroy(){stop();link.remove();window.removeEventListener('message',receive);}};
}
