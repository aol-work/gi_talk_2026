// These controls remain available in windowed mode and through keyboard shortcuts.
export const presentationControls = '#overview-button, footer .controls, .carousel-nav, .carousel-status, .camera-stations, .video-controls button, .video-hint, .demo-reveal, .demo-prompt-play, .demo-video > a';

export function syncPresentationMode(document, presenting) {
  document.documentElement.classList.toggle('presenting', presenting);
  document.querySelectorAll('video').forEach(video => { video.controls = !presenting; });
  if (presenting && document.activeElement?.closest(presentationControls)) {
    const presentation = document.getElementById('presentation');
    presentation.tabIndex = -1;
    presentation.focus({preventScroll: true});
  }
}
