const CONFIG = {
  sunoProfile: 'https://suno.com/@thejavawockee',
  spotifyArtist: 'https://open.spotify.com/artist/2jlUzpM2pe2yn9NtjjgxVA?si=KzKqrHSDSQe5PG3lijsbfg',
  spotifyEmbed: 'https://open.spotify.com/embed/artist/2jlUzpM2pe2yn9NtjjgxVA?utm_source=generator&si=7ef2b008b9d24472',
  twitchUsername: 'thejavawockee',
  youtubeChannel: 'https://www.youtube.com/@JavaWok',
  youtubeVideoId: 'https://youtu.be/OQ73rHBqjnY?si=rBGGYxXtFZ3u5g8q',
};

const coinScreen = document.querySelector('#coin-screen');
const site = document.querySelector('#site');
const insertCoin = document.querySelector('#insert-coin');

function startArcade() {
  coinScreen.classList.add('coin-screen--leaving');
  window.setTimeout(() => {
    coinScreen.hidden = true;
    site.hidden = false;
    document.body.classList.add('arcade-started');
    document.querySelector('#home').focus({ preventScroll: true });
  }, 400);
}

insertCoin.addEventListener('click', startArcade);
document.addEventListener('keydown', (event) => {
  if (!coinScreen.hidden && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    startArcade();
  }
});

const menuToggle = document.querySelector('#menu-toggle');
const nav = document.querySelector('#main-nav');
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('nav--open', !expanded);
});
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    nav.classList.remove('nav--open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }
});
document.querySelector('#back-to-start').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

document.querySelectorAll('.music-section .text-link').forEach((link) => link.href = CONFIG.sunoProfile);
document.querySelector('#spotify-link').href = CONFIG.spotifyArtist;
document.querySelector('#youtube-link').href = CONFIG.youtubeChannel;

function embedUrl(value, service) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return '';
    if (service === 'spotify' && url.hostname === 'open.spotify.com' && url.pathname.startsWith('/embed/')) return url.href;
    if (service === 'twitch' && url.hostname === 'player.twitch.tv') return url.href;
    if (service === 'youtube' && url.hostname === 'www.youtube-nocookie.com' && url.pathname.startsWith('/embed/')) return url.href;
  } catch { return ''; }
  return '';
}

const spotifyEmbed = embedUrl(CONFIG.spotifyEmbed, 'spotify');
if (spotifyEmbed) {
  const iframe = document.querySelector('#spotify-embed');
  iframe.src = spotifyEmbed;
  iframe.hidden = false;
  iframe.previousElementSibling.hidden = true;
}

if (/^[A-Za-z0-9_]{4,25}$/.test(CONFIG.twitchUsername)) {
  const iframe = document.querySelector('#twitch-embed');
  const player = new URL('https://player.twitch.tv/');
  player.searchParams.set('channel', CONFIG.twitchUsername);
  player.searchParams.set('parent', window.location.hostname || 'localhost');
  player.searchParams.set('muted', 'true');
  iframe.src = player.href;
  iframe.hidden = false;
  iframe.previousElementSibling.hidden = true;
  document.querySelector('#twitch-link').href = `https://www.twitch.tv/${CONFIG.twitchUsername}`;
}

if (/^[A-Za-z0-9_-]{11}$/.test(CONFIG.youtubeVideoId)) {
  const iframe = document.querySelector('#youtube-embed');
  iframe.src = `https://www.youtube-nocookie.com/embed/${CONFIG.youtubeVideoId}`;
  iframe.hidden = false;
  iframe.previousElementSibling.hidden = true;
}

const audio = document.querySelector('#audio-player');
const trackList = document.querySelector('#track-list');
const trackTitle = document.querySelector('#track-title');
const trackArtist = document.querySelector('#track-artist');

async function loadTracks() {
  try {
    const response = await fetch('tracks.json');
    if (!response.ok) throw new Error('Track list unavailable');
    const tracks = await response.json();
    const validTracks = Array.isArray(tracks) ? tracks.filter((track) => {
      if (!track || typeof track.title !== 'string' || typeof track.file !== 'string') return false;
      try {
        const url = new URL(track.file, window.location.href);
        return url.origin === window.location.origin && url.pathname.toLowerCase().endsWith('.mp3');
      } catch { return false; }
    }) : [];
    if (!validTracks.length) return;
    trackList.innerHTML = '';
    validTracks.forEach((track, index) => {
      const button = document.createElement('button');
      button.className = 'track-button';
      button.type = 'button';
      button.innerHTML = `<span class="track-index">${String(index + 1).padStart(2, '0')}</span><span class="track-name"></span><span class="track-play">▶</span>`;
      button.querySelector('.track-name').textContent = track.title;
      button.addEventListener('click', async () => {
        if (audio.dataset.track === track.file) {
          if (audio.paused) await audio.play().catch(() => {});
          else audio.pause();
          return;
        }
        audio.src = track.file;
        audio.dataset.track = track.file;
        trackTitle.textContent = track.title;
        trackArtist.textContent = track.artist || 'The Javawockee · Original music';
        await audio.play().catch(() => {});
        trackList.querySelectorAll('.track-button').forEach((item) => item.classList.remove('track-active'));
        button.classList.add('track-active');
      });
      trackList.append(button);
    });
  } catch {
    trackList.innerHTML = '<p class="empty-state">Add MP3 files to <code>music/</code>, then list them in <code>tracks.json</code>. They’ll appear here as a selectable playlist.</p>';
  }
}

loadTracks();

