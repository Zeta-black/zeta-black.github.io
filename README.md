# Portfolio

Personal site for Thakarshi Anand A. React and TypeScript on Vite, plain CSS, no backend.

## Run it

```powershell
npm install
npm run dev
```

Opens on http://localhost:5173/

Production build:

```powershell
npm run build
npm run preview
```

`npm run build` writes to `dist/`. `npm run preview` serves that folder so you can check the
real build before deploying.

## Where things live

```
public/
  images/
    profile/          portrait
    projects/         project screenshots
    hackathons/       award photos and certificates
    work/             screenshots from ARTINU and other work
    certifications/   certificate scans
    tech/             technology icons used by the skills grid
  resume/resume.pdf   the file the Resume button downloads

src/
  data/               all the content, this is the part you edit
  sections/           one file per section of the page
  components/         nav, cursor, starfield, wave, headlamps, masonry, modal, tech grid, text reveal
  hooks/              scroll reveal, active section, media queries
  styles/             one stylesheet per area
  utils/asset.ts      builds asset URLs so they survive a GitHub Pages sub-path
```

## Updating the content

Everything visible on the site comes from `src/data/`. You should not need to open a component
to change text.

**Resume** — replace `public/resume/resume.pdf` with the new file, keep the same name. The
Download buttons pick it up automatically. If you want the downloaded file to have a different
name, change `resume.filename` in `src/data/profile.ts`.

**Projects** — `src/data/projects.ts`. Copy an existing block and edit it. Fields:

| Field | What it does |
| --- | --- |
| `title`, `summary` | shown on the card |
| `detail` | the paragraph inside the modal |
| `tech` | the pill tags |
| `award`, `context` | the green pill and the line under the title |
| `image` | the card thumbnail, path relative to `public/` |
| `gallery` | photos inside the modal |
| `github`, `demo` | buttons in the modal, leave out if there is no link |

**Experience** — `src/data/experience.ts`. Newest first. `detail` is an array, one string per
paragraph. `website` adds the Visit website button, `github` adds the repository button.

**Skills** — `src/data/skills.ts`. Groups in order, each with a list of technologies.

Every entry needs three things: `name`, `icon`, and `note`. `icon` is a filename in
`public/images/tech/` and is required by the type, so a tile can never render as an empty box.
`context` is the small category line in the popup and `note` is the sentence under it.

`tint` is the brand colour, and it is always on. Hovering brightens and lifts the icon rather
than introducing the colour.

Icons are rendered as CSS masks, not `<img>`, so the file's own colour is ignored and `tint`
controls it. That means every icon must be a **solid silhouette** on a 24x24 viewBox. Real brand
marks come from https://simpleicons.org, one library so the set stays consistent. The ones with
no usable official mark (CUDA, DSP, digital electronics, communication, microwave, embedded,
MATLAB, YOLO, Supervision, SQL, SMTP) are hand drawn in the same idiom in that folder.

To add one, drop a solid-fill SVG into `public/images/tech/` and reference it by filename.

**About text, name, links** — `src/data/profile.ts`.

**Awards, certificates, papers** — `src/data/credentials.ts`.

## Replacing images

Drop the file into the right folder under `public/images/` and update the path in the matching
data file. Paths are written without a leading slash, for example
`images/projects/fish-biomass-detection.jpg`.

Keep filenames descriptive. Large photos are worth resizing before adding them, nothing here
needs to be wider than about 1600px.

## Deploying to GitHub Pages

First set the base path in `vite.config.ts`:

- Site at `https://<username>.github.io/` → leave `BASE` as `'/'`
- Site at `https://<username>.github.io/<repo>/` → set `BASE` to `'/<repo>/'`

Then either of these:

### Using the deploy script

```powershell
npm run deploy
```

This builds and pushes `dist/` to a `gh-pages` branch. In the repository, go to
**Settings → Pages** and set the source to the `gh-pages` branch, root folder.

### Using GitHub Actions

Push the repository, then in **Settings → Pages** set the source to **GitHub Actions** and use
the standard Vite workflow: build with `npm ci && npm run build` and upload `dist/` as the
Pages artifact.

`public/.nojekyll` is already there so GitHub Pages will not try to run Jekyll over the build.

## Notes

- The starfield, the wave, the cursor and the reveal animations all switch off when the
  operating system has "reduce motion" turned on.
- The cursor never mounts on touch devices, so phones and tablets keep normal behaviour.
- Violet, magenta and cyan carry the environment and the interface (`--accent`). The cursor is
  the one warm thing on the page (`--lamp`), so it never gets lost against the background.
- The headlamps are a crop from the reference image, not a drawing, and live at
  `public/images/hero/headlamp.png`. One crop is used on both sides, mirrored on the right. To
  swap them, replace that file. The edges are faded with a CSS mask because the crop carries its
  own near-black background and a hard edge would show as a rectangle.
- They sit below the nav band, not level with it. The nav is a centred max-width container, so as
  the viewport narrows its brand mark walks toward the corner; anything level with the bar
  collided with it below 1440. They stand down below 860px, where the nav collapses.
- Project order is deliberate and lives in `src/data/projects.ts`: everything with a screenshot
  comes first, newest first, then everything else, newest first.
- `Masonry` fills two columns by alternating, so reading across a row gives items 1 and 2, then 3
  and 4, and that order survives. An earlier version packed each card into whichever column was
  shortest; the bottoms lined up beautifully and the sequence was destroyed.
- Card images have no fixed aspect ratio. Forcing them into one box either letterboxed the wide
  screenshots or cropped the readouts off the tall ones, so each keeps its own ratio and the
  masonry absorbs the difference.
- The hero traces are four SVG sines drawn at 200% width and slid left by half, so a wavelength
  that divides the tile loops invisibly. They are masked back over the left third so nothing runs
  through the name. Pure CSS animation, so the compositor handles it and the main thread stays
  free.
- Repeating card surfaces deliberately avoid `backdrop-filter`. There are a dozen of them over an
  animated canvas, and blurring the backdrop forces every one to re-rasterise on each scroll
  frame. It is kept only on singular elements: the nav, the modal and the tech panel.
- Headings use `RevealText`, which clips each word and lifts it into place on a stagger. It
  shares the same IntersectionObserver as the rest of the page, so the motion stays on one
  system.
- No API keys, environment variables or backend. It is a static site.
