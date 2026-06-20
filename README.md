# Portfolio — Irene Reyes Carmona

Personal portfolio website built as a static site with semantic HTML, CSS and
vanilla JavaScript. Served by NGINX in a Docker container, deployed on Railway.

No frameworks. No dependencies. No build step.

## Stack

| Layer          | Technology                              |
|----------------|-----------------------------------------|
| Structure      | HTML5 semantic                          |
| Styling        | CSS3 — custom properties, BEM, ITCSS    |
| Behaviour      | JavaScript ES2022+ vanilla              |
| Fonts          | Inter, JetBrains Mono (self-hosted)     |
| Server         | NGINX mainline on Alpine Linux          |
| Container      | Docker (nginx-unprivileged)             |
| Deployment     | Railway                                 |

## Project structure

```
portfolio/
├── .dockerignore              # Files excluded from Docker build context
├── .gitignore                 # Files excluded from Git
├── Dockerfile                 # Production image (nginx-unprivileged:mainline-alpine)
├── nginx.conf                 # NGINX server block (gzip, cache, security headers)
├── railway.toml               # Railway config: edge HTTP headers
├── LICENSE                    # Custom — see file
├── README.md                  # This file
│
└── public/                    # Document root served by NGINX
    ├── index.html             # Semantic HTML — no inline styles or scripts
    ├── 404.html               # Custom error page
    ├── robots.txt             # SEO — allow indexing
    ├── favicon.svg            # Browser tab icon (inline data URI)
    │
    └── assets/
        ├── icons/
        │   └── sprite.svg     # SVG icon sprite (referenced with <use>)
        ├── css/
        │   └── styles.css     # ITCSS + BEM, mobile-first, print styles
        ├── js/
        │   └── app.js         # Modular, DOM API, no innerHTML with external data
        ├── fonts/
        │   ├── inter-400.woff2
        │   ├── inter-600.woff2
        │   └── jetbrains-mono-400.woff2
        ├── img/
        │   └── irene-reyes-carmona-profile.webp
        └── docs/
            └── irene-reyes-carmona-cv.pdf
```

## Local development

No build step required. The site is static HTML, CSS and JS.

### Without Docker

Open `public/index.html` in a browser. For a proper local server (required
for correct MIME types and JavaScript module loading):

```bash
# Python 3 (included in macOS and most Linux distributions)
cd public
python3 -m http.server 8080

# Then open http://localhost:8080
```

### With Docker

```bash
# Build the image
docker build -t portfolio .

# Run the container
docker run -p 8080:8080 portfolio

# Open http://localhost:8080
```

## Deployment on Railway

### First deployment

1. Push this repository to GitHub
2. Sign in to [railway.app](https://railway.app) with your GitHub account
3. **New Project → Deploy from GitHub repo** → select this repository
4. Railway detects the Dockerfile and builds automatically
5. Go to **Settings → Networking → Generate Domain** to get a public URL

### Subsequent deployments

Every push to `main` triggers an automatic redeploy on Railway.

### Custom domain

In Railway: **Settings → Networking → Custom Domain**. Add your domain and
configure the DNS records as instructed.

## Configuration checklist

After cloning, these items need to be personalised:

| Item                    | File                | Action                                       |
|-------------------------|---------------------|----------------------------------------------|
| Profile photo           | `public/assets/img/`| Add `irene-reyes-carmona-profile.webp`        |
| CV (Spanish)            | `public/assets/docs/`| Add `irene-reyes-carmona-cv.pdf`             |
| Contact form ID         | `public/index.html` | Formspree ID already set: `mvznekno`          |
| Canonical URL           | `public/index.html` | Update with your Railway or custom domain     |
| Open Graph URL          | `public/index.html` | Update `og:url` URL                           |

## Multilingual approach

This portfolio supports **Spanish and English** with a language toggle in the
nav. However, **the CV is only available in Spanish**. The download button
clearly indicates this in both languages:

- In Spanish: "Descargar CV (PDF)"
- In English: "Download CV (PDF, in Spanish)"

This is an honest choice: rather than offering an unfaithful English
translation of the CV, the language of the document is explicitly stated so
visitors know what they will download.

If an English CV is added in the future:

1. Save it as `public/assets/docs/irene-reyes-carmona-cv-en.pdf`
2. Rename the current PDF to `irene-reyes-carmona-cv-es.pdf`
3. Restore the language-based href logic in `app.js` (see git history)
4. Update both labels in `app.js`

## Maintenance — sections that need periodic updates

| Section          | When to update                          | Where to edit                              |
|------------------|------------------------------------------|--------------------------------------------|
| Now section      | Every 1-3 months                        | `index.html` `<section id="now">` + `app.js` translations |
| Now date         | When updating Now items                 | `data-i18n="now.updated"` + `now.updated` in `app.js`     |
| Availability     | When work status changes                | `<body data-availability="open">` (see options in `app.js`) |
| Collaborative project | When scope is defined / repo exists | `index.html` collab card + `app.js` translations          |
| Year in footer   | Automatic (JS reads current year)       | No manual update needed                                    |
| CV PDF           | When CV content changes                 | Replace file in `public/assets/docs/`                      |

## Availability states

The `data-availability` attribute on `<body>` controls the availability badge
and section. Possible values:

| Value           | Visual            | Use when                              |
|-----------------|-------------------|----------------------------------------|
| `open`          | Green pulsing dot | Actively looking for work             |
| `listening`     | Amber pulsing dot | Open to opportunities while employed  |
| `not-looking`   | Grey pulsing dot  | Employed and not seeking changes      |
| `closed`        | Hidden            | Not available — hides badge + section |

## Technical decisions

Decisions made consciously, not by default.

### Why no framework?

This is a single-page static portfolio. React, Vue or Angular would add
a build step, a runtime, and kilobytes of JavaScript for zero benefit.
Vanilla JS with DOM API is sufficient and demonstrates understanding of
the platform.

### Why self-hosted fonts?

Google Fonts introduces an external dependency, adds DNS resolution latency,
and sends visitor data to Google. Self-hosted woff2 files are served by the
same NGINX with 30-day cache headers. No third-party requests.

### Why separate CSS and JS files?

A strict Content Security Policy (`script-src 'self'; style-src 'self'`)
is only possible without inline scripts or styles. CSP is a fundamental
security header. Separating files is not a preference — it is a requirement
for security.

### Why SVG sprite as external file?

External `assets/icons/sprite.svg` keeps the HTML clean and allows the
browser to cache the sprite for 30 days (configured in `nginx.conf`).
Inline SVG sprite in the HTML would inflate the page weight and prevent
caching.

### Why nginx-unprivileged?

The standard `nginx:alpine` image runs the master process as root. The
`nginxinc/nginx-unprivileged` image runs entirely as uid 101. Smaller
attack surface, same functionality. It listens on port 8080 instead of 80,
which Railway maps automatically.

### Why mainline instead of a fixed version?

For a personal portfolio maintained by one person, a floating tag that always
points to the latest mainline with security patches is more practical than
a fixed version that accumulates CVEs. The tradeoff (reproducibility vs
security) is documented. To update:

```bash
docker build --pull --no-cache -t portfolio .
```

### Why no CI/CD pipeline?

This portfolio has no tests, no build step, and a single maintainer. A
GitHub Actions workflow would be ceremony without substance. Railway
deploys on push to `main` — that is the pipeline. If the project grows
to include tests or a build step, a pipeline would be added.

## Fonts

The font files cannot be generated as code. Download them manually:

### Inter (v4)

1. Go to [github.com/rsms/inter/releases](https://github.com/rsms/inter/releases)
2. Download the latest release ZIP
3. Extract `Inter-Regular.woff2` → rename to `inter-400.woff2`
4. Extract `Inter-SemiBold.woff2` → rename to `inter-600.woff2`
5. Place both in `public/assets/fonts/`

### JetBrains Mono

1. Go to [github.com/JetBrains/JetBrainsMono/releases](https://github.com/JetBrains/JetBrainsMono/releases)
2. Download the latest release ZIP
3. Extract `JetBrainsMono-Regular.woff2` → rename to `jetbrains-mono-400.woff2`
4. Place in `public/assets/fonts/`

## Image optimisation

If your profile photo is in JPG or PNG format, convert it to WebP:

- Online: [squoosh.app](https://squoosh.app) — drag the image, select WebP,
  adjust quality to ~80%, download
- CLI: `cwebp -q 80 photo.jpg -o irene-reyes-carmona-profile.webp`

Recommended dimensions: 1360×1360px (square aspect ratio, retina-ready).

## License

This project is **All Rights Reserved**. The source code is published for
transparency and reference only — it cannot be reused, copied, modified or
adapted without prior written permission.

See [LICENSE](LICENSE) for full terms.

For licensing inquiries: <reyescarmona.irene@gmail.com>
