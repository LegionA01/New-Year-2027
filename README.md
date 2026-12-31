# Our Midnight Surprise ❤️

A static romantic New Year website for GitHub Pages.

## Personalise it

1. Keep/add your 13 photos in `assets/` and name them `photo-01.jpg` through `photo-13.jpg`. If you are updating from an older ZIP, copy your existing photo files into the new ZIP's `assets/` folder too; ZIP updates do not automatically carry over files you added locally to a previous extracted folder.
   - JPG, PNG and WebP are supported by browsers; update the extension in `script.js` if needed.
2. Add your two videos later to `assets/` with these exact names: `video-01.mp4` and `video-02.mp4`.
   - The gallery already includes two video frames. Until the files are added, each frame shows a styled placeholder.
   - Once added, the videos autoplay silently and loop inside their frames. Controls remain available; the viewer can unmute or pause them. Autoplay requires muted playback in most browsers.
3. Add a music file you own or are licensed to use as `assets/song.mp3`.
   - Browsers generally block autoplay. She can tap **Play our song** after opening the surprise.
4. Edit `nicknames` near the top of `script.js` to change the rotating names.
5. Edit the `letter` string in `script.js` if you want to change the message.

## Preview locally

Open `index.html` in a modern browser. For a more reliable local preview, run a simple static server from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a new **public** GitHub repository, for example `our-midnight-surprise`.
2. Upload the contents of this folder (`index.html`, `style.css`, `script.js`, and `assets/`).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. GitHub will show the published URL after deployment.

## Important timing note

The countdown unlocks at `2027-01-01 00:00:00` India Standard Time (UTC+05:30). This is a client-side presentation gate, not access control: someone who changes their device clock or inspects the source can bypass it. Keep the link private until you are ready to share it.
