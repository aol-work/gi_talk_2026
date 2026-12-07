// HLS wird bei Bedarf aus dem lokalen Build geladen, niemals von einem CDN.
const players = new WeakMap();
const loadHls = () => import('hls.js/light');

export function setVideoSource(video, src, loader = loadHls) {
  if (players.has(video)) disposeVideo(video);
  video.dataset.mediaSource = src;
  if (!/\.m3u8(?:[?#]|$)/i.test(src) || video.canPlayType('application/vnd.apple.mpegurl')) {
    video.src = src;
    return;
  }
  let settle;
  const state = { disposed: false, request: 0, hls: null, ready: new Promise(resolve => { settle = resolve; }), settle };
  players.set(video, state);
  loader().then(({default: Hls}) => {
    if (state.disposed) return;
    if (!Hls.isSupported()) { state.settle(false); return; }
    const hls = new Hls({ enableWorker: false });
    state.hls = hls;
    hls.on(Hls.Events.MANIFEST_PARSED, () => state.settle(true));
    hls.on(Hls.Events.ERROR, (_, data) => {
      if (!data.fatal) return;
      // Keine endlosen Wiederholungen; der Original-Link bleibt erreichbar.
      state.settle(false); hls.destroy(); state.hls = null;
    });
    hls.loadSource(src);
    hls.attachMedia(video);
  }).catch(() => state.settle(false));
}

export async function playVideo(video) {
  const state = players.get(video);
  if (state) {
    const request = ++state.request;
    if (!await state.ready || state.disposed || request !== state.request) return;
  }
  if (video.isConnected) await video.play().catch(() => {});
}

export function pauseVideo(video) {
  const state = players.get(video);
  if (state) state.request++;
  video.pause();
}

export function disposeVideo(video) {
  pauseVideo(video);
  const state = players.get(video);
  if (state) {
    state.disposed = true;
    state.settle(false);
    state.hls?.destroy();
    players.delete(video);
  }
  video.removeAttribute('src');
  video.load();
}
