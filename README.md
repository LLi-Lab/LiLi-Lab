# Li Lab website

The site lives in the repository root and uses plain HTML, CSS, and JavaScript with a dark Ultramarine theme.

## Local preview

Run `python3 -m http.server 8765 --bind 127.0.0.1` from the repository root and open `http://127.0.0.1:8765/`. You can also open `index.html` directly in a browser.

## Editing images

Save static website images as `.jpg` under `assets/images/`.

| Folder | Content |
| --- | --- |
| `home/` | Desktop and mobile homepage GIFs, matching static JPGs, and the About the lab illustration |
| `research/` | Research diagrams |
| `team/` | One portrait per member, shared by the Team listing and the member's profile |
| `lab-life/` | Group photos and lab activities |
| `publications/` | Paper thumbnails and the shared placeholder |
| `icons/` | Contact and social icons |

Replace a member's JPG in `team/` using the same filename to update both pages. For a publication, add a JPG to `publications/` and update that paper's `<img>` in `publications/index.html`. Use a landscape 8:5 image, ideally 640 × 400 pixels, and set its `width`, `height`, and `alt` attributes.

Keep each homepage GIF aligned with its matching JPG (`hero-desktop` or `hero-mobile`). The JPG is shown while the animation loads and when the visitor prefers reduced motion.

## GitHub Pages

Merge the redesigned site into the upstream `main` branch. In the upstream repository, open **Settings → Pages** and select **Deploy from a branch → main → /(root)**. The `.nojekyll` marker enables static publishing and `CNAME` contains the existing custom domain.

The previous Jekyll site was based on the [Greene Lab website template](https://github.com/greenelab/lab-website-template).
