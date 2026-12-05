# Joe Joe Coffee & Açaí — A2 Creative Application

An independent educational website by Sophia DeSantis for Fairfield University MKTG 2241.

The required disclaimer is displayed at the very top of every view:

> This website was created for educational purposes only and does not represent or reflect the official website of the business.

## Project direction

Sophia explicitly chose a new interactive café design rather than adapting either Golf Passport repository. This project belongs in its own new repository, `joe-joe-coffee-acai-a2`; it does not replace `creative-website` or the personal website.

The concept uses the business's yellow accent, warm coffee tones, product photography, and community focus. The pink and plum quiz area is an original design choice inspired by açaí. The target audience interpretation is local residents, students, commuters, and visitors seeking a café break; this is design reasoning rather than a confirmed customer demographic.

## Research and source access

Reviewed on December 4, 2026:

- [Official homepage](https://www.joejoefairfield.com/): accessible; product categories, contact details, hours, photographs, and official ordering link.
- [Official story](https://www.joejoefairfield.com/our-story): accessible; Joe and Sarah's community-centered café story.
- [Official menu](https://www.joejoefairfield.com/menu): accessible; directs visitors to official pickup ordering.
- [Official ordering destination](https://joe-joe-109663.square.site/): linked by the official website. Prices and availability are intentionally left to the official ordering service.
- [Instagram](https://www.instagram.com/joejoe_fairfield/), [Facebook](https://www.facebook.com/profile.php?id=61574790067909), and [TikTok](https://www.tiktok.com/@joejoecoffee): the research tool could not access these pages. The provided profile URLs are retained as outbound links; no claims about their posts are made.

Photos are from the official website, optimized and hosted locally for this classroom concept. Original image URLs are recorded in `asset-sources.json`. They are not claimed as original photography. DM Sans and Fraunces are locally hosted with their OFL licenses in `assets/`.

## Interactive features

- Menu filters for coffee, açaí, sweets, and saved favorites.
- Favorites with accessible state announcements and browser-local persistence.
- Two-question café mood quiz, six possible product matches, back navigation, and restart.
- Responsive navigation with Escape dismissal.
- Official ordering, maps, phone, story, and social links. The website does not accept orders or payments.

## Run locally

No install or build is needed:

```sh
python3 -m http.server 8766
```

Open `http://localhost:8766/`.

## Publish with GitHub Pages

In the new repository, set **Settings → Pages → Deploy from a branch → main → /(root)**. `.nojekyll` keeps this a plain static site. All local references are relative so the website works at a repository subpath.

Published website: [Joe Joe Coffee & Açaí — Student Café Concept](https://sophiadesantis.github.io/joe-joe-coffee-acai-a2/).

Repository: [sophiadesantis/joe-joe-coffee-acai-a2](https://github.com/sophiadesantis/joe-joe-coffee-acai-a2).

## Validation

Browser verification covers local images and fonts, filtering, saved favorites and persistence, all six quiz outcomes, keyboard navigation, required disclaimer visibility, section links, and responsive layouts. The public deployment was verified on December 4, 2026, including byte-for-byte checks of all deployed application files, images, and fonts. See [QA.md](QA.md) for the completed record.
