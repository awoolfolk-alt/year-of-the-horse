# The Year of the Horse: Writing My Fortune, 2025–2054

My i.c.stars C60 leadership deliverable, built as an 8-bit level map: each year is a level you walk to and open. It's a 10-year timeline covering my past (2025), my present (2026), and my vision for 2027–2054. Each year has a title, a fortune, an image, and a reflection.

**Live site:** _add your GitHub Pages link here_

## Structure

```
index.html        title screen, world map, level pop-ups
css/runner.css    8-bit side-scroller theme
js/runner.js      game logic: buddy jumps on crates/enemies, head-bumps item boxes to open each year
data/years.js     ALL written content (edit this to update text)
images/           one photo per year, named by year
```

## Adding photos

Name each photo by year and drop it in `images/`:

`2025.jpg, 2026.jpg, 2027.jpg, 2028.jpg, 2029.jpg, 2034.jpg, 2039.jpg, 2044.jpg, 2049.jpg, 2054.jpg`

If a photo is a `.png`, change that year's `image` path in `data/years.js`.

## Run locally

Open `index.html` in your browser. No install needed.

## Deploy (GitHub Pages)

1. Push this folder to a public GitHub repo.
2. Go to **Settings → Pages → Build and deployment**.
3. Set Source to **Deploy from a branch**, Branch to `main`, Folder to `/ (root)`.
4. Wait about a minute. Your site will be at `https://<username>.github.io/<repo-name>/`.
