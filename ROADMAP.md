# Story of Leo — Roadmap

## 2026-12-22 · Journey first edition
“Looking back.” replaces the short About text at `about.html`. First edition contains nine chapters, 37 images and 22 captions. Owner authorized publication after release checks.

Edit prose in `_journey/manuscript.md`. Edit placement, frame references, alt text and captions in `_journey/photographs.json`. Chapter 0 is the opening. Other placements count paragraphs from 1 within each chapter. Groups at the same position follow file order. Use only approved, sanitized web copies. Run `python3 tools/journey.py` to regenerate About, then `python3 tools/preview.py` for a separate static preview. Keep source originals and private records outside Git.

Local checks passed for complete text, captions, image metadata, mobile and desktop reading, keyboard, links, reduced motion, no-script fallback and existing V2 navigation and gallery behavior in Chromium and WebKit. Four obsolete V1 checks fail identically on the previous release. Physical iPhone Safari and VoiceOver remain pending. Confirm GitHub Pages and live content separately after push.


## December 4 — Kaua and desktop caption cleanup

- Owner approved publication after desktop formatting fix. Includes December 3 navigation, smoother Home lanes and new About headshot draft.
- Added Kaua as sixth image-only portrait story; seven frames. Cover: supplied `4.jpg`, wider green-shirt woodland portrait. Numbered 1–4 retained in order, with wider garden context and candid breaks.
- Sequence: BBB05457 (garden wall), 1.jpg (backlit green-shirt portrait), 2.jpg (looking up), DSCF4581 (lying on grass), 3.jpg (close portrait), 4.jpg (woodland railing), DSCF4599 (upside-down branch).
- Reviewed 17 Kaua and 17 Vivian files; IG folders excluded as alternate exports. Vivian held back: meadow sequence adds less range than strengthening Events and Adventures. Optional future shortlist: DSC00373, DSC00419, DSC00454, DSC00510, DSC00662. Originals untouched; 21 Kaua responsive WebPs total 3,787,806 bytes.
- Film/event card captions now stack title and sentence across card width. Legacy 12-column editorial grid caused squeezed, overlapping desktop text; scoped CSS override fixes it without changing full project layouts.
- Verified 10 site checks, 9 motion tests, clean diff. Desktop/mobile Kaua opening, seven loaded images, natural framing, close/Escape and exact opener focus return checked. Film captions use full card width on desktop/mobile; sentences below titles, no mobile overflow. Muted previews and unmuted full-film controls checked.
- Evidence and exact source sequence: `outputs/portrait-review-2026-12-04/`. Publish approved; confirm matching Pages deployment and live assets before marking release complete.

## December 3 follow-up — local draft

- Desktop navigation sits to the right of LEO FAN; mobile links stack underneath. Regular-weight typography retained.
- Home lanes now compensate for fractional scroll rounding with a small inner-track transform; measured tile widths preserve spacing across recycling. Native horizontal browsing and existing pause controls retained. Archive runtime unchanged.
- About's first photograph replaced with supplied December 3 headshot; responsive 480/960/1440px WebP copies preserve framing. Original untouched; remaining About photographs unchanged.
- Verified: 10 site checks, 9 motion tests (including fractional movement with rounded native scrolling), and clean diff whitespace. Browser checked desktop/mobile navigation, new portrait loading, no mobile overflow, photo opening, Escape and exact opener focus restoration. Reduced-motion behavior covered by existing automated checks; OS setting not toggled.
- Screenshots: `outputs/nav-flow-2026-12-03/about-desktop.jpg` and `about-mobile.jpg`. Local preview: `http://127.0.0.1:8766/about.html`.
- Next: owner review headshot framing and motion on their phone; publish this draft only after approval. No blockers. Unrelated untracked experimental assets preserved.

## December 3 release preparation

- Added Caleb as fifth image-only Portraits project. Six supplied photographs, no visible name/caption. Cover: LEO01296, pouring coffee.
- Ordered story: LEO01312 (sunlit room), LEO01280 (coffee preparation), LEO01278 (lamp/equipment detail), LEO01296 (pouring), LEO01306 (profile), LEO01335 (cup/notebook detail).
- Created 480/960/1440px WebP derivatives (18 files, approximately 1.45 MiB combined); originals untouched. Existing renderer, expanding gallery and lazy loading reused.
- Fresh checks: 10 site checks and 8 motion tests pass; diff whitespace clean. Caleb desktop/mobile gallery opens with all six photographs, natural framing and no mobile overflow; Escape restores exact opener. Portrait names/descriptions remain visually absent.
- Publishing includes existing continuous Home flow, compact Archive, stacked regular-weight navigation, About copy/social growth, footer cleanup, named event/film projects and Services improvements. Unused Aero experiments and local review outputs excluded.
- Release evidence: local `outputs/release-2026-12-03/`. Next action after push: confirm matching GitHub Pages run succeeds and verify public Caleb gallery/media and updated About.

## November 29 audit cleanup — ready for local review

- About placeholders replaced with concise draft copy using confirmed Seattle/UW/photography/film background. Owner should review personal perspective wording, especially “the life I want to build” and “Photography gives me a way to pay attention.”
- Unavailable shop and private practice utility removed from public footers; `practice.html` remains accessible directly.
- Latest owner direction: personal portrait cards and galleries show no visible names or descriptions. Accessible labels retained. Event, adventure and film captions remain. Nicole uses over-shoulder still; Sakura uses close portrait; neither rotates. Event cover rotation retained.
- Women in UX projects distinguished as owner-confirmed “Vibe-Coding Portfolios” and existing “UX Role Possibilities Panel.”
- Mt. Ruth has only one verified supplied/catalog image; cover now links directly to outdoor Archive. Need approach, partner/action, terrain detail and summit/descent frames from same outing before creating fuller story.
- Archive buttons handle broad browsing; menu shows current category's subdivisions only. Street joins City & street and full archive. Singular status labels corrected. Escape works from display selector after closing transition.
- Home has clearer Enter action, darker sunset veil and Contact. Services has inquiry near top and after packages, sentence case package names/details, and relevant portfolio links. Existing prices and terms retained.
- Existing 10 site checks, 8 motion checks and diff check pass. Browser reviewed desktop and 390px mobile navigation, categories, photo/mixed galleries, Escape/focus return, scroll return (364.5px), muted previews and native full-film playback. Reduced-motion lifecycle tested automatically and source reviewed; OS preference not toggled. Mail destinations checked; no email sent.
- Review notes and screenshots: `outputs/cleanup-2026-11-29/review.md`. Local server: `http://127.0.0.1:8766/`. Next: owner review copy/backdrop and approve exact release; no publishing performed.

## November 29 navigation polish — local draft

Removed decorative arrows from main pages and gallery controls. Shared navigation now uses regular weight, with all five links beneath LEO FAN on desktop and mobile. Verified About and Home layout, including 320px mobile width without horizontal overflow. Desktop/mobile captures: `outputs/masthead-review/`. Existing 10 site checks, 8 motion checks and diff whitespace check passed. About copy remains three placeholders; next step is owner review of the masthead and a decision on personal stories for About. No publishing performed.

## November 28 review — next actions

1. Review dated Instagram metrics and profile links now added to About. Owner confirmed screenshot belongs to Instagram @leo.inframe. Connected profiles verified today through Metricool: Instagram/TikTok `leo.inframe`, YouTube channel `UCnCJHFg2T2L0UHBdC-1fXsw`. TikTok remains a separate profile link; no TikTok metrics claimed.
2. Finish About's three existing copy placeholders. Send rough personal introduction, what draws you to subjects, and what you want viewers to feel.
3. Expand Adventures first: currently one photograph. Supply 2–3 coherent shoots with 6–12 distinct frames each, plus preferred order and cover.
4. Deepen portrait stories: Nicole currently has two stills/two clips; Christie five stills, Isabella six, Anabel three. Add Kaua when ready. Prefer wide scene, gesture/action, close portrait, quiet detail and candid reaction over near-duplicates.
5. Add strongest new films with title, master file, poster preference, original social link and confirmed credits. Date and attribute any per-film stats; distinguish personal work from commissions.
6. Finish release review: continuous Home flow and compact Archive remain local changes. Check mobile selection, keyboard return, media loading and reduced motion before approving publication.
7. Confirm shop readiness and included print fulfillment before treating shop link/print benefits as ready to buy. Reconcile outdated README and historical release notes.

### Social section prepared locally

About now contains verified direct Instagram, TikTok and YouTube links; Services links to that section. Homepage stays image-first. No social embeds, tracking or automatic analytics integration added.

Compact Instagram growth box highlights +471.4% follower growth and +6,390.4% views growth. Social profiles use accessible inline icons. Source screenshot records: 5,153,793 views; 10,714 followers at snapshot; +8,660 net followers; +6,390.4% views and +471.4% followers versus October 28. Displayed dashboard period October 29–November 27, 2026. Snapshot values are historical, not live counters. Percentage baselines are not assumed to match net-followers calculation.

Still useful: whether traffic includes paid distribution; 2–3 strongest post links with dated results if per-project proof desired. Keep clients, causal results, unique reach and service outcomes unclaimed unless supported.

## Current direction

Photography and film first. Preserve sunset-backed moving exhibition, raspberry accents, original image framing, and plain HTML/CSS/JavaScript. Navigation: Home, Portfolio, Services, Archive, About. Publish only after owner approves exact release.

## Implemented locally

- Home: scroll-to-enter media introduction, drifting gallery, pause control, image spotlight and film playback.
- Portfolio: Photography / Film; Portraits / Events / Adventures filters; ordered photo stories, animated opening, keyboard close and focus restoration.
- Portraits: Nicole mixed-media sequence, Christie, Isabella, Anabel. Older environmental portraits remain in Archive.
- Nicole sequence: wide walking clip, creek portrait, close-turn clip, over-shoulder portrait.
- Christie: full-length blossom-path cover; lawn-profile gallery background. Isabella has separate gallery background.
- Events: Women in UX lecture (7 photographs), Figma (9 photographs), WIUX UX Role Possibilities Panel (8 photographs); responsive local image copies, originals preserved.
- Services: approved packages, booking terms, email inquiries. Legacy investment links redirect here.
- Archive retains existing route and collections. About has photographs and three explicit text placeholders.
- Page wipes use native browser view transitions; reduced-motion styling supplied.

## Verification

- 2026-11-18: 10 static site checks, 6 motion checks, and `git diff --check` passed.
- Prior recorded browser review: both event galleries opened with expected counts. About reviewed at desktop and narrow mobile widths. These visual checks were not repeated in this audit.
- Tests do not establish visual quality, remote image availability, sound/playback behavior, or successful publication. Four motion tests cover older homepage code; two cover current exhibition behavior.
- Local HEAD: `014c095` (moving exhibition release). Working tree contains subsequent unpublished edits and new portrait/event assets. Live production was not checked in this audit.

## Next milestone — review and prepare current release

Base polish started November 18: shared desktop navigation enlarged; Services heading/spacing corrected; Services and About descriptive copy raised to 16px; package price hierarchy and touch targets improved. AI-startup positioning research parked at owner's request. No positioning changes planned for this release.

1. Review Events and Nicole on desktop and phone. Approve covers, ordering, and included frames.
2. Check gallery opening/closing, Escape, focus/scroll restoration, filters, muted previews, full playback, reduced motion, and page transitions in actual browsers.
3. Decide whether About placeholders may remain for this release or replace them with owner-provided copy.
4. Confirm print benefits in Services can be fulfilled; separately confirm shop readiness before relying on its public link.
5. Reconcile outdated README, inspect exact release diff, include required portrait/event derivatives, and exclude unused Aero experiment assets.
6. Ask owner to approve exact release. Only then publish and verify public pages and media.

## Pending / deferred

- Kaua: source photographs not supplied; do not fabricate fifth portrait project.
- About: introduction, personal story, creative approach remain unfinished.
- Shop: fulfillment/account readiness unverified; no on-site payments planned.
- Further archive redesign and extra motion: deferred until current work reviewed.

## Local review commands

```sh
python3 -m http.server 8766 --bind 127.0.0.1
python3 tests/check_site.py
node --test tests/home-motion.test.js
git diff --check
```

Use existing server if already running. Open `/portfolio.html?category=events` for event review and `/portfolio.html?category=portraits` for portraits.

<!-- ponytail: document current milestone only; add tooling when repeated work warrants it. -->
