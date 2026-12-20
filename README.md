# Nicolas Faross — academic website

A personal academic website built with Eleventy 3 and Bootstrap 5.3. The build produces a static site with local assets and system fonts.

## Development

Requires Node.js 22.12.0 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:8080. Eleventy rebuilds the site when source files change.

## Build and deployment

```sh
npm run build
```

The generated site is in `dist/`. Deploy that directory to a static host. For hosting under a repository subdirectory:

```sh
npm run build -- --pathprefix=/website/
```

The included GitHub Pages workflow can be started manually from GitHub Actions. It builds and uploads `dist/` and supports repository subdirectories and custom domains.
