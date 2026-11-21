import { videoText } from './texts.js';
import { formatText } from './text-utils.js';
// Keep keyboard focus in the presentation, outside the cross-origin player.
let apiPromise;
function youtubeAPI() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!apiPromise) apiPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const timer = setTimeout(() => reject(new Error(videoText.timeout)), 15000);
    window.onYouTubeIframeAPIReady = () => { clearTimeout(timer); resolve(window.YT); };
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = () => { clearTimeout(timer); reject(new Error(videoText.unavailable)); };
    document.head.append(script);
  }).catch(error => { apiPromise = undefined; throw error; });
  return apiPromise;
}
export function mountVideoControls(frame, media, onTime = () => {}) {
  let cueTimer, cueTriggered = false;
  let player, ready = false, wantsPlayback = false, frozenAtEnd = false, generation = 0;
  const controls = document.createElement('div'); controls.className = 'video-controls';
  const toggle = document.createElement('button');
  const stop = document.createElement('button'); stop.textContent = videoText.stop;
  const mute = document.createElement('button'); mute.textContent = videoText.mute;
  const status = document.createElement('span'); status.setAttribute('role', 'status');
  controls.append(toggle, stop, mute, status); frame.after(controls);
  const label = () => { toggle.textContent = frozenAtEnd ? videoText.replay : wantsPlayback ? videoText.pause : videoText.play; };
  const preview = () => {
    const button = document.createElement('button'); button.className = 'play-robot-video';
    button.setAttribute('aria-label', formatText(videoText.playLabel, {title:media.title}));
    const poster = document.createElement('img'); poster.className = 'video-poster'; poster.alt = '';
    poster.src = `https://i.ytimg.com/vi/${media.id}/hqdefault.jpg`;
    poster.onerror = () => { poster.hidden = true; };
    const title = document.createElement('strong'); title.textContent = media.prompt;
    const hint = document.createElement('span'); hint.className = 'video-hint'; hint.textContent = formatText(videoText.previewHint, {seconds:media.end});
    button.append(poster, title, hint); button.onclick = togglePlayback;
    frame.replaceChildren(button); label();
  };
  async function start() {
    const token = ++generation;
    status.textContent = videoText.loading; toggle.focus({preventScroll:true});
    try {
      const YT = await youtubeAPI();
      if (token !== generation || !frame.isConnected) return;
      const target = document.createElement('div'); frame.replaceChildren(target);
      player = new YT.Player(target, {
        host: 'https://www.youtube-nocookie.com', videoId: media.id,
        playerVars: {playsinline:1, controls:0, disablekb:1, rel:0, end:media.end, origin:location.origin},
        events: {
          onReady: event => {
            if (token !== generation) return;
            ready = true; status.textContent = '';
            if (Number.isFinite(media.fallAt)) cueTimer = setInterval(() => {
              if (token !== generation || frozenAtEnd || cueTriggered || event.target.getPlayerState() !== 1) return;
              const time = event.target.getCurrentTime();
              if (time >= media.fallAt) { cueTriggered = true; onTime(time, media.fallAt, 'fall'); }
            }, 50);
            const iframe = event.target.getIframe(); iframe.tabIndex = -1; iframe.inert = true;
            iframe.title = media.title;
            if (wantsPlayback) event.target.playVideo();
          },
          onStateChange: event => {
            if (token !== generation) return;
            // Stay inside the clip on its last visible frame instead of showing
            // YouTube's end screen. Ignore state changes caused by this seek.
            if (frozenAtEnd) {
              if (event.data === 1) event.target.pauseVideo();
              return;
            }
            if (event.data === 0) {
              frozenAtEnd = true; wantsPlayback = false; label();
              const current = event.target.getCurrentTime();
              onTime(current, null, 0);
              const duration = event.target.getDuration();
              const end = Math.min(...[current, duration, media.end].filter(value => Number.isFinite(value) && value > 0));
              event.target.pauseVideo();
              if (Number.isFinite(end)) event.target.seekTo(Math.max(0, end - .08), true);
              event.target.pauseVideo();
              return;
            }
            onTime(event.target.getCurrentTime(), null, event.data);
            if ([0,1,2].includes(event.data)) { wantsPlayback = event.data === 1; label(); }
          },
          onError: () => { if (token === generation) { reset(); status.textContent = videoText.error; } },
          onAutoplayBlocked: () => { wantsPlayback = false; label(); status.textContent = videoText.autoplayBlocked; },
        },
      });
      player.getIframe().tabIndex = -1;
      player.getIframe().inert = true;
    } catch (error) {
      if (token === generation) { reset(); status.textContent = error.message; }
    }
  }
  function togglePlayback() {
    if (ready && frozenAtEnd) {
      frozenAtEnd = false; cueTriggered = false; wantsPlayback = true; onTime(0, null, 'reset'); label();
      // Seeking clears YouTube's end boundary; loading restores the short-clip limit.
      player.loadVideoById({videoId:media.id,startSeconds:0,endSeconds:media.end});
      return;
    }
    wantsPlayback = !wantsPlayback; label();
    if (ready) { if (wantsPlayback) player.playVideo(); else player.pauseVideo(); }
    else if (!player && wantsPlayback) start();
  }
  function reset() {
    generation++; clearInterval(cueTimer); cueTriggered = false; onTime(0, null, 'reset'); player?.destroy(); player = undefined; ready = false; wantsPlayback = false; frozenAtEnd = false;
    status.textContent = ''; mute.textContent = videoText.mute; preview();
  }
  function toggleMute() {
    if (!ready) return;
    if (player.isMuted()) player.unMute(); else player.mute();
    mute.textContent = player.isMuted() ? videoText.unmute : videoText.mute;
  }
  toggle.onclick = togglePlayback; stop.onclick = reset; mute.onclick = toggleMute;
  preview();
  return { togglePlayback, stop: reset, toggleMute, cueFall() { if (ready) { onTime(player.getCurrentTime(), null, 'fall'); } }, destroy() { generation++; clearInterval(cueTimer); player?.destroy(); controls.remove(); } };
}
