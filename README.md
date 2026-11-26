ArshiA Akhavan's Website.

Built with [Hugo](https://gohugo.io) (extended, v0.169.0) and its own small set of templates; there is no external theme.
It is deployed to GitHub Pages by `.github/workflows/hugo.yml` on every push to `master`.

## Editing content

| What | Where |
|---|---|
| Name, role, bio, interests, education, status badge, resumé buttons, profile links | `content/authors/admin/_index.md` (photo: `avatar.jpg` next to it) |
| Homepage sections and their order (`weight`) | `content/home/*.md` |
| Publications | `content/publication/<name>/index.md` |
| Projects (`featured: true` shows a project before "Show all") | `content/project/<name>/index.md`, picture in `featured.svg` (or `featured.png/jpg`) |
| Blog posts (own page at `/blog/`; set `active: true` in `content/home/blog.md` to also list them on the homepage) | `content/blog/<slug>/index.md`, images next to it |
| Navigation bar | `config/_default/menus.yaml` |
| Footer, description | `config/_default/params.yaml` |
| Resumé PDFs | `static/uploads/` |
| Company logos / skill icons | `assets/media/icons/brands/`, `assets/media/icons/` |

Blog posts support two shortcodes: `{{< spoiler >}}hidden text{{< /spoiler >}}` and
`{{< video src="clip.mp4" caption="…" >}}`.

Project diagrams (`featured.svg`) are inlined and themed by CSS. Use only the classes
`box`, `box2`, `soft`, `ln`, `dash`, `t`, `t2`, `tm` and no hard-coded colors, so they work in light and dark mode.

## Local preview

```sh
hugo server
```

## Layout

- `layouts/`: page templates (`home.html`, `page.html` for blog posts, `section.html` for the blog index) and partials in `layouts/_partials/`.
- `assets/css/main.css`: all styles (colors are tokens at the top; dark mode overrides follow).
- `assets/js/main.js`: theme toggle, menu, folding, project filters, BibTeX/abstract toggles, spoilers.
- `static/fonts/`: self-hosted JetBrains Mono and Comic Neue (SIL OFL). Icons in `assets/icons/` are from Font Awesome Free (CC BY 4.0).
