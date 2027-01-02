# Gabriel Cordero Ceramics

The website, in English, French and German. There is nothing to install or build.

- **Pieces for sale**: `works.js`. Change a price, set `"sold": true`, or copy a block to add a piece.
- **Photographs**: `photos/` (large, about 1500 px) and `photos/small/` (about 720 px), as `.webp`, with the same file name in both.
- **French and German for pieces and categories**: `translations.js`. Names of pieces stay in English in every language. A text with no translation is shown in English.
- **Page texts**: the `.html` files. Each text is written three times, marked `lang="en"`, `lang="fr"` and `lang="de"`.
- **Menu, buttons and footer**: `words.js`.
- **Colours and layout**: `style.css`.
- **Shelves**: every pot stands on the shelves at one common scale. `tall` in `works.js` is the height of its cut-out picture in centimetres; `"estimated": true` marks sizes judged from photographs, which are never shown as measurements. `glaze` is the background colour of the page of that piece. A new piece needs a cut-out in `photos/cutouts/` and `photos/cutouts/large/`; without one its ordinary photograph is shown.
- **First screen**: `LINEUP` at the end of `works.js` chooses the pots in front of the name.

Add `?lang=fr` or `?lang=de` to any address to link straight to that language.

## The editing page

`admin/` (https://gcorderoceramics.ch/admin/) changes all of the above without touching code. Tapping a text or photo in the preview opens it in three languages; Publish sends every change to `main` as one commit, "Website edit: …".

- **The lock**: this repository is public and holds no password. Publishing needs a fine-grained GitHub key (this repository only, Contents: read and write) made by the owner. Each device keeps it encrypted with the owner's password (`core.js`, `vault`). If a device is lost, delete the key at github.com/settings/personal-access-tokens.
- **The draft** stays on the device until it is published. `sw.js` shows it at `admin/preview/`, for that browser only.
- **Keep for the editor**: `<main id="main">` in every page, the three `lang` versions side by side, and plain data (no code) in `words.js`, `works.js` and `translations.js`.
- `admin/vendor/` is the WebP encoder from @jsquash/webp 2.1.0 (Apache 2.0), used where the browser cannot write WebP, as in Safari.

## The heap of pots on the home page

`jar.js` runs it (physics: `matter.min.js`, Matter.js, MIT licence). It shows the names in `GALLERY` (end of `works.js`) that also have a cut-out in `photos/cutouts/` and an outline in `cutouts.js`. Removing a name from `GALLERY` removes it from the heap; a new photo needs a cut-out made first.

The soft piece of original background behind each cut-out on the shelves (not in the heap) is a small picture in `photos/cutouts/glow/`, placed by `glows.js`. Its last number is 1 for a pot photographed on black: that pot stands on the dark wall of the Work page.

After changing a `.js` or `.css` file, raise the `?v=` number on its link in the pages if visitors must see it at once.

The Work page uses square pictures from `photos/thumbs/`, framed around the whole pot. A new piece without one falls back to `photos/small/`. `sitemap.xml` lists every page for Google; add or remove a piece's lines there when pieces come and go.

The exhibition announcement is the `show` section in `index.html`. It appears and disappears by itself according to `data-from` and `data-until`; for the next exhibition, change the dates, the text and the two flyers.

The three "About" pages are `about.html` (biography), `portfolio.html` and `statement.html`. Portfolio pictures are in `photos/portfolio/` (large) and `photos/portfolio/small/`; in the page, `--r` is each picture's width divided by its height. To add a work, copy an `<li>` block. In the biography, `data-until` and `data-from` switch a sentence on a date.

**Sign-up form**: at the foot of every page, in `site.js` (`join`). It sends the address to Buttondown (`NEWSLETTER`), which asks the visitor to confirm by email and keeps the list; nothing is stored on the site. Never put the email list itself in this repository, which is public.

**Google AdSense**: the ad code is the last thing in the `<head>` of every page. New pages made in the editor copy it from `contact.html`. Never add it to `admin/`: that page handles the GitHub key. `admin/core.js` (`withoutAds`) also removes it from the editor's preview.

**Security rule**: the `Content-Security-Policy` line at the top of every page lets browsers load scripts, pictures and frames from any `https` address, because Google's ads come from addresses that change and Google supports no fixed list. If the ads are ever removed, set it back to this site's own files only. `admin/index.html` keeps its own strict line.
