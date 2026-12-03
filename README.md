# Pass Your Provisional - Zimbabwe

**Pass your provisional first time.** A free practice site for Zimbabwe's VID provisional (learner's licence) test, with real-format timed papers, car diagrams and Zimbabwe road signs. It runs in any browser, so there's no app to download.

> Independent study aid. Not affiliated with the Vehicle Inspectorate Department (VID), the Traffic Safety Council of Zimbabwe or the Ministry of Transport.

---

## Why this exists

Studying for the provisional shouldn't feel like a second test. Pass Your Provisional keeps it simple: learn the signs, read the rules, practise the car diagrams, then sit timed papers until you pass three in a row. Every screen has one job, every answer shows where it comes from, and it all runs free in your phone's browser.

## Features

|                            |                                                                                                                       |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **372 practice questions** | Drawn from 16 VID-style papers (Tests 1–10 and 21–26)                                                                 |
| **Real test format**       | 25 questions, 8-minute timer, 22/25 to pass                                                                           |
| **Full papers**            | Sit any of the 16 papers exactly as written. Passed papers turn green                                                 |
| **Random mock tests**      | 25 questions drawn at random, just like the VID computer                                                              |
| **Topic drills**           | 10 questions on car diagrams, road signs or rules and law, with the answer after each one                             |
| **Zimbabwe road signs**    | Every sign from the papers, on its striped post, grouped as warning, regulatory, information, and robots and markings |
| **Rules of the road**      | Short lessons on speed limits, robots, right of way, overtaking, distances, ages and equipment                        |
| **Flashcards**             | All the signs plus the key numbers                                                                                    |
| **Progress tracking**      | Readiness score, weakest topic, papers passed and a study streak                                                      |
| **Works offline**          | Once the page loads, nothing else needs data                                                                          |

## Quick start

There's nothing to build or install. It's plain HTML, CSS and JavaScript.

```bash
git clone https://github.com/<your-username>/provisional.git
cd provi-pass
python3 -m http.server 8000   # then open http://localhost:8000
```

Opening `index.html` directly also works, but offline mode only switches on when the site is served over `http(s)`.

## Deploy free on GitHub Pages

1. Push all the files (`index.html`, `styles.css`, `sw.js`, `manifest.webmanifest`, `fonts/`, `icons/`) to the root of your repo's `main` branch.
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, then `main` and `/ (root)`.
4. Save. The site goes live at `https://<your-username>.github.io/provisional/` within a minute or two.

Netlify Drop and Cloudflare Pages also work: drag the folder in and you're done.

**After changing any file**, bump `VERSION` in `sw.js` (for example `v1` → `v2`). Otherwise people who installed the app keep seeing the old cached copy.

## How it's built

- **Plain files, no build step:** `index.html` (markup and vanilla JavaScript) and `styles.css`, with no framework
- **Images** are embedded as WebP data URIs, so it never makes a broken request
- **Map** is Zimbabwe's outline from Natural Earth (`world-atlas` 50m, ISO 716), filled with the seven flag stripes
- **Font** is [Overpass](https://github.com/RedHatOfficial/Overpass), a typeface modelled on highway-sign lettering. It's self-hosted in `fonts/` (SIL Open Font License), so visitors' browsers never contact Google or any other third party
- **Offline and installable:** `sw.js` caches every file on the first visit, and `manifest.webmanifest` lets learners add it to their home screen. After that it opens with no data
- **Progress** is saved in `localStorage` on the learner's device only. There's no backend, no accounts and no tracking
- **Routing** uses hash links (`#signs`, `#rules`, `#test`, `#flashcards`, `#progress`) so every view can be bookmarked

## Sources

| Content                                           | Source                                                                     |
| ------------------------------------------------- | -------------------------------------------------------------------------- |
| Questions, answer keys, signs and car diagrams    | VID-style practice papers, Tests 1–10 and 21–26                            |
| Test format (25 questions, 8 minutes, 22 to pass) | The Herald                                                                 |
| Speed limits                                      | The Herald, _How to interpret speed signs_                                 |
| Learner's licence age and validity                | SI 119 of 2023, Road Traffic (Licensing of Drivers) Regulations            |
| Alcohol limit (80 mg per 100 ml)                  | The Herald                                                                 |
| Vehicle equipment                                 | SI 129 of 2015, Road Traffic (Construction, Equipment and Use) Regulations |

## Accuracy notes

The practice papers aren't perfect, so the site handles their known problems openly:

- **3 questions removed:** one diagram is broken in the source, one has an answer key that contradicts its own diagram, and one has two conflicting answers that couldn't be verified.

- **Flagged with an in-app note:**
  - Parking distance from a corner: the papers say both 7 m and 7.5 m.
  - Speed limit for heavy vehicles towing two trailers: the papers say 80 km/h, the Herald says 40 km/h.
  - "Five licence classes": outdated since the SADC-style licence codes arrived in 2023.

Laws and fees change. Always check the current **Highway Code** from the Traffic Safety Council and confirm details at your VID depot.

## Roadmap

- [ ] More questions, aiming toward the size of the official bank (1,000+)
- [ ] An explanation for every answer, linked to the Highway Code section
- [ ] Shona and Ndebele translations
- [x] Installable PWA (add to home screen)
- [ ] Driving school directory by city

## Contributing

Found a wrong answer, an outdated rule or a typo? Open an issue with the test number, the question and your source (Highway Code page, statutory instrument or VID notice). Corrections that come with a source get merged first.

---

Built in by Karen Rumbie 🇿🇼
