# Browser verification

Completed December 4, 2026 against the local website.

## Required assignment checks

- Exact educational disclaimer is the first visible content and remains at the top while scrolling.
- All product photos load. Fonts, scripts, styles, and images are hosted locally.
- Every in-page link has an existing target.
- Phone navigation opens, closes after selection, and dismisses with Escape while returning focus to the toggle.
- Final 320px phone and 1440px desktop layouts have no horizontal overflow. Additional 390px and 768px layouts were checked during development.
- Fixed a narrow-screen quiz-heading overflow and corrected the font weight files during review.
- No browser console errors were observed.

## Interaction checks

- Coffee filter: Italian coffee, Fitspresso, Affogato.
- Açaí filter: Organic açaí bowls.
- Sweets filter: Fresh pastries, Italian ice, Affogato.
- Saved filter: correct empty state before saving and saved açaí item afterward.
- Favorites remain saved after page reload.
- Quiz Next remains disabled until a selection is made.
- Quiz Back retains the first answer.
- All six quiz combinations produce the intended matches:

| First answer | Second answer | Match |
| --- | --- | --- |
| Coffee | Classic | Italian coffee |
| Coffee | Different | Fitspresso |
| Fruity | Classic | Organic açaí bowls |
| Fruity | Different | Italian ice |
| Sweet | Classic | Fresh pastries |
| Sweet | Different | Affogato |

- Restart clears the selections and returns to question one.
- Official ordering link opens the Joe Joe Square page, which lists the Fairfield Post Road location. No order was placed.
- Official website/story, directions, telephone, and supplied social URLs are present and correctly formed. The three social profiles could not be read by the research tool; their content has not been independently verified.

## Publication

Published on December 4, 2026:

- Repository: https://github.com/sophiadesantis/joe-joe-coffee-acai-a2
- Public website: https://sophiadesantis.github.io/joe-joe-coffee-acai-a2/
- GitHub Pages source: `main`, repository root.
- Website implementation commit: `45624c2f38db3892e718120c659bdb58a485b34a`.
- GitHub Pages deployment completed successfully.
- All deployed HTML, JavaScript, CSS, images, fonts, and font-license files returned HTTP 200 and matched the tested files byte for byte.
- Live browser checks passed for menu filtering, saving and removing favorites, and the coffee/different quiz path (Fitspresso).
- Live phone layout at 390px has no horizontal overflow. Mobile navigation closes after choosing a section, and the disclaimer stays at the top.
- No browser console errors were observed on the published website.
