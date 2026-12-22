// Keep the full track, installation film and excerpts from playing over each other.
let filmPlayer;
const fullPlayer = window.SC?.Widget?.('full-player');
function pauseOthers(except) {
  if (filmPlayer && except !== filmPlayer) filmPlayer.pauseVideo();
  if (fullPlayer && except !== fullPlayer) fullPlayer.pause();
  document.querySelectorAll('audio, video').forEach((media) => {
    if (media !== except) media.pause();
  });
}

fullPlayer?.bind(SC.Widget.Events.PLAY, () => pauseOthers(fullPlayer));

window.onYouTubeIframeAPIReady = () => {
  new YT.Player('film-player', {
    events: {
      onReady: ({ target }) => { filmPlayer = target; },
      onStateChange: ({ data }) => {
        if (data === YT.PlayerState.PLAYING) pauseOthers(filmPlayer);
      }
    }
  });
};

document.addEventListener('play', (event) => {
  if (!(event.target instanceof HTMLMediaElement)) return;
  pauseOthers(event.target);
}, true);

document.querySelectorAll('[data-film-link], [data-full-link]').forEach(link => {
  link.addEventListener('click', () => pauseOthers());
});

function keepSectionAcrossLanguages() {
  const section = ['#listen', '#cut-0', '#cut-1', '#full-version', '#archive'].includes(location.hash) ? location.hash : '';
  for (const link of document.querySelectorAll('.mast [hreflang]')) link.hash = section;
}
keepSectionAcrossLanguages();
window.addEventListener('hashchange', keepSectionAcrossLanguages);
