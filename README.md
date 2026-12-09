# The Javawockee Neon Arcade

A responsive, dependency-free arcade themed site with an insert-coin entry screen, links to the existing standalone games, and dedicated Suno, Spotify, Twitch, YouTube, and store enquiry sections.

## Run locally

Open `index.html` directly, or start a local web server in this folder. A server is required for loading the playlist from `tracks.json` and playing local MP3s. For example, in VS Code, use the Live Server extension and open `index.html` with Live Server.

## Add MP3 songs

1. Put each MP3 in the `music/` folder.
2. Edit `tracks.json` to list each track, like this:

```json
[
  { "title": "Neon Highway", "artist": "The Javawockee", "file": "music/neon-highway.mp3" },
  { "title": "Continue?", "artist": "The Javawockee", "file": "music/continue.mp3" }
]
```

The page builds a selectable playlist and native audio player from this list. MP3 files are not included; add your own files.

## Connect your artist and creator profiles

Edit the `CONFIG` object at the top of `app.js`:

- `sunoProfile`: your Suno profile URL.
- `spotifyArtist`: your Spotify artist URL.
- `spotifyEmbed`: an `https://open.spotify.com/embed/...` link from Spotify's Share → Embed menu.
- `twitchUsername`: your Twitch username. Twitch embeds require the website to run on an allowed public HTTPS domain; the local preview uses `localhost`.
- `youtubeChannel`: your YouTube channel URL.
- `youtubeVideoId`: the 11-character ID from a public YouTube video URL. The video is embedded with YouTube's privacy-enhanced domain.

Blank or default values show setup placeholders rather than a broken or misleading embed. The exact profile URLs and embed identifiers were not supplied, so the defaults point to the services until configured.

## Existing website paths

Game links are relative to this folder and expect the arcade folder to sit at `MyWebsite/outputs/arcade-site/` alongside the existing `MyWebsite` project. If you deploy the arcade site alone, change the game URLs in `index.html` to the deployed game URLs. The store enquiry page is not bundled here; connect the store link to its deployed URL when the order form has been added to the website.
