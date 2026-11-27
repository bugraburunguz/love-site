# Hatıra Defterim — Brand assets

SVG files contain outlined lettering, no font dependencies. Transparent backgrounds except app icons. Use horizontal for header, stacked for splash, symbol for collapsed navigation. Use light variants on light surfaces, dark variants on dark surfaces. Mono variants are high-contrast adaptations, not strictly single-ink print separations. Keep aspect ratio and clear space of at least 10% of symbol width. Do not recolor arbitrarily.

## Claude Code integration prompt

Inspect the existing frontend, public asset conventions, theme state and metadata before changing files. Copy this package's svg and icons directories into the appropriate static asset location, e.g. public/brand/hatira-defterim/. Use horizontal-light.svg and horizontal-dark.svg for theme-aware headers, symbol variants for collapsed navigation, stacked variants for splash/login. Set favicon.svg or favicon.ico, apple-touch-icon to icon-180.png and existing manifest icons to icon-192.png and icon-512.png. Do not declare maskable purpose: these icons were not tested for maskable cropping. Use accessible alt text `Hatıra Defterim` for meaningful images, empty alt for decorative duplicates. Keep aspect ratio, avoid stretching, test mobile and desktop, light and dark. Merge brand tokens into the existing design system only after checking conflicts and contrast; do not overwrite semantic tokens. Do not change backend contracts or introduce dependencies. Reference/concept.png is visual inspiration only; use SVG production assets instead. Report changed files and test results.

Trademark clearance and existing application integration have not been verified.
