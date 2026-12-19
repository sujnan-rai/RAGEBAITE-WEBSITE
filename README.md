Grumbleton U Campus Merch Mess

A fictional campus merch store that makes buying free stuff maddening. Every item costs ₹0, and getting one takes patience, steady hands and a sense of humour.

This is a parody of bad UX. Nothing here is real: no payments, no brands, no accounts. Grumbleton U is a made-up university.

What's inside
Unhelpful controls: sorting by "Least Popular" or "Smell (A–Z)", filters that banish categories, a price slider that filters a parallel universe, and a shy "Clear filters" button.
Merch grid: 6 items, each with its own awkward way of being added to the bag.
Shopping bag: backwards quantity buttons, a quirky coupon field and a total of ₹0.00.
Checkout drama: a chain of pop-ups, then a receipt at the end.
Captchas: random puzzles that can show up when you add things or check out.
Login gate: three rounds of confusing credentials before you get in.
Loading screens: very long ones, with elevator music.
Pop-up ads: several at once, with locked close buttons, decoy close buttons and ads that hop around. Clicking an ad summons another, and closing one can summon two.
Extras: cookie banner, pigeon support chat, a pigeon cursor, a session timeout if you stop moving with a full bag, and an optional survey.
Sound: laughter, chimes and music are synthesised in the browser with the Web Audio API. There are no audio files. You can turn sound off in the top bar.
Judge mode

Tick Judge mode in the top bar (or on the login screen) for shorter waits and fewer, gentler ads. If it is on when you finish logging in, a pop-up suggests turning it off for the full experience. You can switch it back on at any time.

Run it locally

It is a plain static site with no build step and no dependencies.

Download or clone the repo.
Open index.html in a browser.

For best results, serve it from a local server instead of opening the file directly:

bash
python3 -m http.server 8000
# then visit http://localhost:8000

Fonts load from Google Fonts, so an internet connection is needed for the intended look. Without one, the site falls back to system fonts.

Project structure
File	Purpose
index.html	Page markup and overlay containers
styles.css	All styling, including the ad and pop-up animations
script.js	All behaviour: grid, bag, checkout, captchas, login, ads and sound
.github/workflows/pages.yml	GitHub Pages deployment workflow
.gitignore, .nojekyll	Standard repo files; .nojekyll stops GitHub from running Jekyll
Deploy to GitHub Pages
Push the project to a GitHub repository with a main branch.
Make sure the workflow file is at .github/workflows/pages.yml.
Push to main, or run the workflow manually from the Actions tab.
The site is published at https://<your-username>.github.io/<repo-name>/.

The workflow copies only index.html, styles.css and script.js into the published site. If you add more files, such as images, add them to the cp line in the Collect site files step.

Accessibility notes

Despite the chaos, the site tries to stay usable:

A skip link jumps straight to the bag.
Dialogs trap focus, and the page behind them is made inert.
Live regions announce messages.
Ad and heading animations switch off for people who prefer reduced motion.
Credits

Built for fun as a prototype. Fonts are from Google Fonts: Comic Neue, Creepster, Monoton, Pacifico, Press Start 2P, Rock Salt, Special Elite, Bricolage Grotesque, Inter and JetBrains Mono.
