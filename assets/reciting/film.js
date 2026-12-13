// The cover is local. Load the YouTube player only when the visitor asks to watch.
(() => {
  const film = document.querySelector('.reciting-film');
  if (!film) return;
  const poster = film.querySelector('.film-poster');
  const pauseClips = () => document.querySelectorAll('audio, video').forEach(clip => clip.pause());
  const closeFilm = () => film.querySelector('iframe')?.replaceWith(poster);
  poster.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    pauseClips();
    const frame = document.createElement('iframe');
    frame.title = poster.getAttribute('aria-label');
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = 'https://www.youtube-nocookie.com/embed/' + film.dataset.video + '?autoplay=1&playsinline=1&rel=0';
    poster.replaceWith(frame);
    frame.focus({ preventScroll: true });
    frame.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
  // Returning to the listening examples must never mix two sound sources.
  document.addEventListener('play', closeFilm, true);
  document.querySelectorAll('a[href="' + poster.getAttribute('href') + '"]').forEach(link => {
    if (link !== poster) link.addEventListener('click', () => {
      pauseClips();
      closeFilm();
    });
  });
})();
