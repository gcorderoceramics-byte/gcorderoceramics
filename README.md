# Gabriel Cordero Ceramics

The website, in English, French and German. There is nothing to install or build.

- **Pieces for sale**: `works.js`. Change a price, set `"sold": true`, or copy a block to add a piece.
- **Photographs**: `photos/` (large, about 1500 px) and `photos/small/` (about 720 px), as `.webp`, with the same file name in both.
- **French and German for pieces and categories**: `translations.js`. A text with no translation is shown in English.
- **Page texts**: the `.html` files. Each text is written three times, marked `lang="en"`, `lang="fr"` and `lang="de"`.
- **Menu and buttons**: the top of `site.js`.
- **Colours and layout**: `style.css`.

Add `?lang=fr` or `?lang=de` to any address to link straight to that language.

## The heap of pots on the home page

`jar.js` runs it (physics: `matter.min.js`, Matter.js, MIT licence). It shows the names in `GALLERY` (end of `works.js`) that also have a cut-out in `photos/cutouts/` and an outline in `cutouts.js`. Removing a name from `GALLERY` removes it from the heap; a new photo needs a cut-out made first.

After changing a `.js` or `.css` file, raise the `?v=` number on its link in the pages if visitors must see it at once.

The Work page uses square pictures from `photos/thumbs/`, framed around the whole pot. A new piece without one falls back to `photos/small/`. `sitemap.xml` lists every page for Google; add or remove a piece's lines there when pieces come and go.

The exhibition announcement is the `show` section in `index.html`. It appears and disappears by itself according to `data-from` and `data-until`; for the next exhibition, change the dates, the text and the two flyers.

The three "About" pages are `about.html` (biography), `portfolio.html` and `statement.html`. Portfolio pictures are in `photos/portfolio/` (large) and `photos/portfolio/small/`; in the page, `--r` is each picture's width divided by its height. To add a work, copy an `<li>` block. In the biography, `data-until` and `data-from` switch a sentence on a date.
