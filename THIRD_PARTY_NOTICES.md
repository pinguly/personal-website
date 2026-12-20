# Licensing scope and third-party notices

The [MIT licence](LICENSE) covers the original website code and layout, including the templates, stylesheets, browser scripts and build configuration, subject to the exceptions below. Third-party material retains its own terms.

## Personal content and photographs

The MIT licence does not cover personal content such as biography text, research descriptions, news, publication lists, software descriptions, contact details or photographs. Publications, slides and teaching materials are also excluded unless they carry a separate licence. This distinction applies to content embedded in templates or data files as well as standalone documents and images.

No additional copyright permission for that content is granted here. Existing licences and any rights available under applicable law remain unaffected. This exclusion does not claim copyright in facts or other material that is not protected by copyright.

## AMS citation style and adaptation

- Upstream work: [American Mathematical Society (numeric)](https://github.com/citation-style-language/styles/blob/master/american-mathematical-society-numeric.csl), from the Citation Style Language styles repository.
- Author: American Mathematical Society. Contributors credited in the stylesheet: Lucian Chauvin and Patrick O'Brien.
- Local upstream file: `src/_includes/csl/american-mathematical-society-numeric.csl`, stored unchanged with its original credits and licence notice.
- Licence: [Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0)](https://creativecommons.org/licenses/by-sa/3.0/); [legal terms](https://creativecommons.org/licenses/by-sa/3.0/legalcode).

The venue-only adaptation by Nicolas Faross (2026) is implemented in `src/_data/publications.js`. That entire file is licensed under CC BY-SA 3.0 rather than the repository's MIT licence and carries an explicit licence header. It adapts the upstream style at build time to omit separately displayed titles, authors, numbering and years, retain additional publication details, use consistent volume and page labels and omit serial commas in CSL name lists. Retain the upstream attribution and identify changes when redistributing an adaptation as required by the licence.

## Bootstrap

[Bootstrap](https://getbootstrap.com/), version 5.3.9, is used under the MIT licence. Copyright (c) 2011–2026 The Bootstrap Authors. The full notice is included in the installed package at `node_modules/bootstrap/LICENSE`.

The build copies Bootstrap's CSS and JavaScript into `assets/vendor/` and its licence into `assets/vendor/bootstrap-LICENSE.txt` in the generated site. Keep that notice with redistributed Bootstrap files.

## Profile icons

| Local files | Source | Licence and notice |
| --- | --- | --- |
| `src/_includes/icons/github.svg`, `src/_includes/icons/linkedin.svg` | [Bootstrap Icons](https://icons.getbootstrap.com/); copyright (c) 2019–2024 The Bootstrap Authors | MIT; full notice in [bootstrap-icons.txt](src/assets/vendor/licenses/bootstrap-icons.txt) |
| `src/_includes/icons/orcid.svg`, `src/_includes/icons/google-scholar.svg` | [Simple Icons](https://github.com/simple-icons/simple-icons) | CC0-1.0; full notice in [simple-icons.txt](src/assets/vendor/licenses/simple-icons.txt) |

The icon paths are unchanged. Display size, CSS classes, current-colour fills and decorative accessibility attributes were added. The Simple Icons SVG titles were removed to avoid duplicate accessible names.

## Pacwoman artwork

`src/assets/images/software/pacwoman-sprites.png` is an unchanged copy of the [Pacwoman sprite sheet](https://github.com/pinguly/pacwoman/blob/main/assets/images/spritesheet_lisa_1.png). CSS displays a single frame from the image.

Copyright 2023 Nicolas Faroß and Yvonne Neuy. The artwork is distributed under the project's BSD 3-Clause terms, preserved in [pacwoman.txt](src/assets/vendor/licenses/pacwoman.txt). Retain that notice when redistributing the artwork.

## University and project logos

These assets are excluded from the repository's MIT licence. Their respective owners retain their rights; this repository does not grant a separate licence to reuse them. Source links document provenance, not permission. Reuse remains subject to each owner's applicable terms or permission.

| Local file | Source and attribution |
| --- | --- |
| `src/assets/images/chalmers-logo.svg` | Chalmers University of Technology; wordmark obtained from the [official Chalmers staff page](https://www.chalmers.se/en/persons/faross/) |
| `src/assets/images/software/logic1-logo.png` | Logic1 project; unchanged organisation image from the [official GitHub organisation](https://github.com/logic1-eu) |
| `src/assets/images/software/oscar-logo.svg` | OSCAR project; unchanged [official OSCAR logo](https://www.oscar-system.org/public/OSCAR-Logo.svg) |

Brand names and marks belong to their respective owners. The repository's MIT licence grants no trademark rights or endorsement.

## Build dependencies

Eleventy, Citation.js and markdown-it are build-time dependencies. The installed direct packages `@11ty/eleventy`, `@citation-js/core`, `@citation-js/plugin-bibtex`, `@citation-js/plugin-csl` and `markdown-it` declare the MIT licence and include their own licence files. Their dependencies retain their individual terms; the root MIT licence does not relicense them. Exact installed versions are recorded in `package-lock.json`.

## Included notices

The notices under `src/assets/vendor/licenses/` are copied unchanged into `assets/vendor/licenses/` in the generated site. Keep applicable copyright and licence notices with redistributed third-party material.
