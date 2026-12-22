// Keep the embedded film and the listening examples from playing over each other.
let filmPlayer;
function pauseRecordings(except) {
  document.querySelectorAll('audio, video').forEach((media) => {
    if (media !== except) media.pause();
  });
}

window.onYouTubeIframeAPIReady = () => {
  new YT.Player('film-player', {
    events: {
      onReady: ({ target }) => { filmPlayer = target; },
      onStateChange: ({ data }) => {
        if (data === YT.PlayerState.PLAYING) pauseRecordings();
      }
    }
  });
};

document.addEventListener('play', (event) => {
  if (!(event.target instanceof HTMLMediaElement)) return;
  filmPlayer?.pauseVideo();
  pauseRecordings(event.target);
}, true);

document.querySelectorAll('[data-film-link], [data-full-link]').forEach(link => {
  link.addEventListener('click', () => {
    filmPlayer?.pauseVideo();
    pauseRecordings();
  });
});

function keepSectionAcrossLanguages() {
  const section = ['#listen', '#cut-0', '#cut-1', '#full-version', '#archive'].includes(location.hash) ? location.hash : '';
  for (const link of document.querySelectorAll('.mast [hreflang]')) link.hash = section;
}
keepSectionAcrossLanguages();
window.addEventListener('hashchange', keepSectionAcrossLanguages);
