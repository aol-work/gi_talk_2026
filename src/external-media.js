// Originalquellen bleiben erreichbar, auch wenn ein Browser HLS nicht abspielt.
export function externalMediaLink(src) {
  const link = document.createElement('a');
  link.href = src.includes('dreamzero0.github.io') ? 'https://dreamzero0.github.io/' : src;
  link.target = '_blank'; link.rel = 'noreferrer'; link.className = 'external-media-link';
  link.textContent = src.endsWith('.m3u8') ? 'Video auf der Projektseite öffnen (Internet)' : 'Originalvideo öffnen (Internet)';
  return link;
}
