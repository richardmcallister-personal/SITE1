# manutd.wiki — handover for a new chat (updated 30 Dec 2026)

Paste this as the first message of a new conversation, with the GitHub repo
`richardmcallister-personal/SITE1` attached. Read `CLAUDE.md` in the repo first; it
holds the layout, environments, working rules, design tokens and data conventions.
This file only says where things stand.

## On dev only: Floodlights (27 Dec 2026)

Design direction A from the Dec 2026 mockups (Taste Skill, then checked with Impeccable), on `redesign` /
dev.manutd.wiki. **Not on `main`**; Richard decides. So `main` and `redesign` differ in design until then.

- Home, Season and Archive are rebuilt as full-width pages (`body.fl`, bands are `.sec`). Every other page keeps its
  cards and takes the red masthead, title band (`.pagehead`, built by `MU.nav`), type and footer.
- 30 Dec 2026, Richard approved bringing the useful parts of live back ("go with your suggestions on dev"): homepage photo about a third
  shorter; crests, head-to-head bar and both teams' form in the next-match band (`.vs`); latest result and table straight after it;
  Squad listed by position with big shirt numbers (`renderSquad`, the stats table is behind a button); footer cut to official links,
  sister sites and small print; Ask moved from a floating button into the masthead (`.askbtn`).
- Section links: `SUB` in mu.js is the one list. It draws the row under the masthead (`.subnav`) and decides which section is lit from the
  address, before the name passed to `MU.nav`. The row scrolls away with the page. `body.hassub` on Home and Archive holds its 44px before the
  script runs. A new page that isn't in a row or the footer is only reachable by search, so add it to `SUB`.
- `#matchSheet.up` and the other reserved heights in index.html must be re-measured when the homepage bands change.
- The layer is the "Floodlights" block at the end of `mu.css`. Tokens `--mastbg` (red), `--night` (black) `--mist --steel --cond --px --gap`.
  Fonts: Archivo, and Anton for the wordmark, self-hosted in `assets/fonts/` (OFL). Red is for United's goals and the one main action.
- Navigation is five sections: Matches, Season, Players, Archive, Shirts. The rest is in the footer.
- Home states: upcoming, live, just finished (6 h), no fixture. The season bars come from the fixtures feed.
- `seats.json` (cheapest seat per home game) is written by `python3 tools/build_seats.py` from `AVAIL` in
  `trips/index.html`; run it whenever seat prices change.
- Sections filled by live data hold their height in advance (the "room held" rules in Home and Season), so the page doesn't
  jump while scrolling. If a section's size changes, update its number there for desktop, tablet and phone.
- Hero photos are 1200 px wide, soft on a large Mac screen. Originals at 2400 px would fix that.

## State of the site

Everything below is live on manutd.wiki (branch `main`, Worker `site1`) and identical on
dev.manutd.wiki (branch `redesign`, Worker `site1-dev`, which proxies all data calls to
the live Worker). See `git log` for the latest commit on each branch.

- Redesign shipped: shared shell, hub in three columns, dark mode, phone tab bar,
  sticky pills on player pages, tabs on the season page.
- Performance/accessibility pass done (CLS fixed by reserving card space, sized crest
  and portraits, contrast via tokens, skip link, one `main` per page, consent for GA).
- Google Analytics 4 (`G-QZZVNDNYN9`) with Consent Mode v2, EEA-scoped: denied by
  default for EEA/UK/CH (country stamped by the Worker as `<meta name="mu-country">`),
  Accept / No thanks bar only there, "Cookies" control in the footer.
- Ask the archive: floating crest button on every page + `/ask/` page. Worker route
  `/ask` (POST `{q}`) builds a context from the site's own JSON (players, seasons incl.
  cup ties, opponents with home/away splits, managers, records, `history/facts.json`),
  the Wikipedia lead/infobox for people, the best-matching Wikipedia article for topics,
  and the live table/fixtures/injuries, then calls Haiku 5.5 (thinking disabled, plain
  text ≤110 words). Caps: 300/day, 20/hour/visitor; answers cached a week under
  `ask:a:v7:<sha>` — bump the version string to invalidate. Secret `ANTHROPIC_API_KEY`
  is on the live Worker only. `?debug=topic` shows which entities/article a question
  picks without calling the model.
- Goal events reconciled against the official score everywhere (`MU.goalEvents`,
  `pushTick`): a feed goal the score never counted is "ruled out", never alerted.
- Team news: newest flag per player wins; a player who then started/came on shows as
  "back"; feed age and squad-list date shown.
- Shirts: newest first, counts in brackets, tick/star badges, Buy links (eBay.de default;
  eBay.co.uk, Tradera, Classic Football Shirts in the panel).
- Trips: in the shared shell; finished matches drop off the rail after kick-off + 3 h.
- Premier League for every club: Worker `/api/pl` (380 fixtures, slimmed, 20-min cache),
  Season page **League** tab (by matchweek, club filter), match centre works for any
  game (United extras gated on `OURS`; other games refresh every 10 min client-side and
  at 15-min cadence in the Worker's live window), club pages have a "This season" block.
- Season page by competition (tabs at every width, `MU.tabs(..., {always:true})`):
  **United** (position tiles, remaining fixtures, results, pace sheet) · **Premier League**
  (table + every game by matchweek) · **Champions League** (league-phase table with
  top-8 / play-off / out bars + every game by matchday; qualifying hidden unless a club
  is picked). Desktop ≥900px: table left, games right. Club picker is a dropdown for both. Game lists: an "Earlier" button (past weeks, collapsed) above the current week (open), then upcoming weeks in date order; picking one club opens every week in date order.
  Tab ids are `united`, `premier-league`, `champions-league` (not `#pl` — that is the table).
- Top scorers / Top assists (top 10, ties share a rank) under both tables, from Worker route
  `/api/leaders?c=pl|cl&k=goals|assists` (API-Football topscorers/topassists, slimmed, 3-h cache).
  CL figures include qualifying rounds (that is how the feed counts them).
- Ask: club questions include that club's CL games; Europe questions get the CL table and
  latest/next CL games. Answer cache bumped to `ask:a:v9:`.

- Player archive goals for 2025/26 on come from the feed's goal events (`build_clubs.py`, cache
  `tools/data/feed_scorers.json`); before 1 Nov 2026 those seasons had no scorers at all.

- 1 Nov 2026 evening (all live on main):
  - Trips: visitor setup (airport, adults, currency with ECB rates via Frankfurter, budget, nights, hotel choice; defaults =
    Richard's) and cheapest / shortest / most flexible options. Only CPH fares are cached; other airports get a live search.
  - Calendar: Worker `/calendar.ics` (all, `?comp=pl|europe|cups`, `?venue=home|away`, `?m=<uid>` one match) built from
    fixtures.js; provisional = TENTATIVE + "(provisional)". UID = season-comp-opponent-h/a (`MU.fxUid` = worker `fxUid`).
  - fixtures.js entries may carry `sales:[{what,opens,closes,who}]` (UTC) — drives ticket events and alerts. Keep them current.
  - Alerts: hourly `fixtureWatch` in the Worker diffs fixtures.js against KV `push:fxsnap:v1` → "kick-off moved / confirmed /
    new fixture" (pref `changes`) and ticket windows (pref `tickets`, at opening and 24 h before closing, once each).
  - Where to watch: `watch.json` (official PL and UEFA lists, dated) + `watch.js`, on match pages; country from mu-country.
    Sofascore was considered and rejected (no public API, blocks non-browser clients, terms).
  - Season page: interactive comparison (pace.json now has per-game `m` and `w2`; shareable `?cmp=&v=&m=&t2=`).
  - New pages: /find/ (build_find.py → find/index.json), /history/timeline/ (build_timeline.py + timeline-club.json),
    /compare/ (player comparison, feed for starts/minutes from 2010/11), Milestone watch (build_milestones.py →
    history/milestones.json + milestones.js) on the hub and match page.

- Kit cards: 'memorable matches' removed (no per-match kit data exists anywhere reliable); 'who wore it' = that season's squad.
- Scheduled tasks: weekly data refresh (Tue 05:31, also fills fixtures.js `sales` from the public ticket pages);
  seat availability Mon/Wed/Fri 12:15 on Richard's Mac via his signed-in Chrome (reminder push at 11:45).

- Shirt numbers page redesigned (jersey hero, number groups, holder cards, pitch XI). Calendar `;` escape fixed in the Worker.
- Images (live 4 Nov): every away ground in grounds.json has `photo` (Wikimedia Commons, credited + licence; self-hosted
  webp in grounds/img, 1200 + 480 `-s`); Old Trafford lives in mu.js (`OT`). `MU.groundFor(f)` → ground photo on the match
  page (`#venue`) and the hub report (`MU.report(f,{photo:true})` + `MU.fillReport`). `MU.face(player)` puts feed portraits
  beside goals/cards/subs. `MU.highlightsBox` embeds the newest official "highlights" video from feeds yt-pl / yt-manutd
  (tap to play, youtube.com embed) and falls back to a YouTube search link. Both YouTube channel feeds currently come back
  empty (YouTube RSS 404/500 for those channels; yt-pl id corrected to UCG5qGWdu8nIRZqJ_GgDwQ-w) — the link shows meanwhile.
  Commons downloads from the container get 429s; retry slowly with a site UA.

- Languages (live 6 Nov): English, Irish, Spanish, French, German, Swedish, Danish on every page. Worker `pickLang`
  (cookie `mu_lang`, else Accept-Language, else English) injects `window.MU_LANG`, `/i18n/i18n.js` and `/i18n/<lang>.js`
  into `<head>` and sets `<html lang>`; footer has a Language select. `i18n.js` translates text nodes/attributes by their
  English text (MutationObserver), numbers as `{0}`, ordinals as `{0}th`, names as `{N}`/`{M}`/`{P}`; dates with named
  months/weekdays follow the language (Irish names built in, desktop Chrome has none). Dictionaries:
  `tools/data/i18n/<lang>.json` → `tools/i18n/build.py` → `<lang>.js` (UI, ~230 KB, sync in head) + `<lang>-long.js`
  (prose, async). Wikipedia leads via `localWiki` (interlanguage link, KV `wiki:ll:v1:<lang>:<title>`, English when the
  language has no article). Ask: POST carries `lang`; answer in that language; cache `ask:a:v9:<lang>:…`.
  Not translated by design: feed text (news headlines, venues, injury types outside the list), names, book/film titles.
  Translations were machine-made by language; Richard reviews the Irish.

- Design review (7 Nov, dev only): red masthead + Anton site name; hub = next match → latest result → team news →
  three fixtures (phone) → table → milestones (3, short headlines, "View all") → on this day → Explore United (Matchday /
  Players / History). One row style for fixtures/results (date + KO left, crest + competition, score or calendar right).
  Squad page tabs Squad / Availability (#availability) / Pick your XI (#pick) with a tap-a-position player dialog.
  New strings are in tools/data/i18n (+ ntpl.txt templates for milestone headlines). Checked at 375/390/430 + 1280.

- 7 Nov: redesign merged to main (live). Baleba is in MANUAL_OUT in mu.js (lapses 30 Nov or when he plays).
  Remove and re-add the Home Screen icon to pick up launch images.

- 7 Nov pm (live): second design review — hub top row = next match (2/3) + latest score/recap (1/3); timeline etc. only
  on the match page; Last five its own card; red masthead + light search ("Search players, matches, shirts…"); bordered
  8px cards; uppercase section labels with a red marker; sentence-case actions; black phone tab bar, first tab "Hub";
  Full table → /season/#premier-league. Ask has a microphone (Web Speech) and Read aloud; Permissions-Policy allows
  microphone=(self).

- 7 Nov evening (live): site footer (dark band, sections, Official, Other sites with icons in assets/sites/);
  Match alerts fold (localStorage mu:alertsHidden); /accessibility/ statement (contact postmaster@manutd.wiki) after an
  axe-core 4.10 WCAG 2.2 A/AA scan of 20 pages × light/dark × 1280/390 — now 0 violations. Re-run that scan after big
  design changes and keep the statement's "Known issues" honest. Finals XI on /numbers/ laid out by recorded position.

- 8–11 Nov (live): Martínez in MANUAL_OUT for Villa (lapsed 8 Nov). Comeback filter counts in brackets; thriller tag now
  shows the real total ("8-goal thriller"), filter "Seven goals or more". Seasons can carry a `video` field in
  seasons.json (1998-99 has the Dailymotion review x2ypgs0): it shows as a thumbnail linking out, because that upload
  blocks embedding. `provider: "youtube"` plays inline via youtube-nocookie (2007-08 has g77BHn0vlmg, live 12 Nov);
  check a new clip actually plays in a browser before shipping.

- 12 Nov (live): player pages have a United journey (`#journey` in player/index.html, `journey(A,b)`): Wikipedia club
  path, one stop per United season (apps/goals bars, trophies from seasons.json, moments: first goal, goal no. 50/100/…,
  hat-tricks, finals). Score links: match centre when the goal has a feed id, else season page `#d<YYYY-MM-DD>` (season
  results rows now carry those ids and highlight on arrival; only league/FA Cup rows exist before 2010). Finals line-ups
  stop at 1992-93 (numbers/finals.json), so later players show no finals — needs a source if wanted.
- Workers Builds once missed a push to redesign (no check run on GitHub); an empty commit re-triggered it.

- 12 Nov evening (live): 29 trophy seasons have a key-match video (`video` in seasons.json: provider youtube, id, title,
  by = channel; 1999 is now Amazon Prime's inline piece, Dailymotion dropped). Picked official channels first (club, FA
  Cup, EFL, NBC, FIFA, Pathé/Movietone), fan uploads only where nothing official embeds — those can be taken down; check
  with YouTube oEmbed (401 = embedding off) before adding. No video yet: 1907-08, 1908-09, 1910-11, 1951-52, 1955-56,
  1956-57, 1964-65, 1966-67. /highlights/ (top nav, before Links) lists them all, era filters, plays in place.
- /where/ "Where did they go?": tools/build_departures.py (in update.sh, incremental via wiki_revs_departures.json) →
  history/departures.json. Players who left from 1990/91 with 10+ apps or 2+ seasons, plus all former managers; next club
  = first spell listed after the last United spell; honours = winners only from the Honours section, dated ≥ year left;
  players with an open United spell (out on loan) are skipped. Linked from hub Explore and footer, not the top nav.
- Carrick sacked 12 Nov 2026: managers.json `to` set, pinned in build_managers.py END so Wikipedia lag can't reopen it;
  season ticker says "Vacant". When a successor is confirmed: update the ticker and let the weekly refresh add him.

- 16–18 Nov (live): Pochettino head coach from 18 Nov (manual ADD in build_managers.py, now also in Wikipedia's table;
  dedupes by name + start year). Portrait srcset uses Wikimedia's standard widths 330/500/960 only — 440/660 fail for
  new images (Wikimedia no longer renders arbitrary widths); img falls back to 330 on error.
- 18 Nov (live): structured data + llms.txt. tools/build_ld.py writes a static block into every page <head> between
  <!--ld--> markers (meta description + JSON-LD: WebSite with SearchAction → /search/?q=, SportsTeam #team, WebPage,
  BreadcrumbList); re-run it after adding a page (add the page to PAGES). Template pages add their entity at runtime via
  MU.ld()/MU.desc() in mu.js: player + manager → ProfilePage/Person, match → SportsEvent, highlights → ItemList of
  VideoObject. dev.* gets <meta name="robots" content="noindex, nofollow"> from mu.js. static/manutd/llms.txt (served at
  /llms.txt): summary, notes for LLMs, key pages, JSON data files. No sitemap.xml yet (offered); robots.txt is
  Cloudflare-managed.
- 21 Nov (live): llms.txt and fixtures.txt now sent as UTF-8 via _headers (dashes showed as "â€“"); llms.txt kept ASCII
  and expanded to every page plus the main data files. When adding a page or data file, add it to llms.txt and to
  PAGES in tools/build_ld.py. Note fixtures.txt says "Checked 30 October 2026" - nothing rebuilds it.
- 22 Nov (live): /news/ "News briefing". Worker buildNews() (NEWS_FEEDS, 13 outlets) runs from the hourly :07 cron at
  07 and 18 UK, stores KV news:v1 (3-day TTL); route /news.json serves it (in SERVICE, so dev proxies to live) and builds
  once if missing. Keeps 36 h, groups articles about the same story (names/words shared with the story's first item;
  names in >7% of items ignored so "Pochettino" can't chain stories), labels Confirmed (2+ major/local) / Reported /
  Rumour (transfer wording, or tabloid/fan only), drops lone fan-site pieces. `report` in news.json = items per outlet
  or the HTTP error. From Cloudflare: Football365 403s; Guardian, Telegraph, manutd.com block bots (left out, no
  spoofing). Headlines/standfirsts are the outlets' own; next step offered: Haiku-written neutral headline + summary.
  tools/build_news.py is the same logic for previews. Explore + footer link; no hub card yet.
- Shell commands that touch worker.js are refused by a privacy guard in these sessions (the file holds a personal
  contact detail). Edit worker.js with the editor and test new code in a separate file; Cloudflare's build is the
  syntax check (a failed build keeps the previous version live). Richard to decide whether to switch that contact to
  the site's postmaster address.
- 26 Nov (live): Richard's own photographs. static/manutd/photos/ holds <name>.webp (1200 on the long
  side) + <name>-s.webp (480), EXIF stripped, and photos.json: `credit`, `matches` keyed by feed fixture id, `timeline`
  keyed by "<event date>|<event type>". mu.js: `MU.photos()`, `MU.shot(p,credit,sizes)`, `MU.stands(el,fixtureId)` =
  the "From the stands" strip on the match page (#standsSheet; four across on desktop, sideways swipe on phones).
  Timeline cards show a photo when photos.json has their key. Old Trafford (`OT` in mu.js) now uses Richard's pitch-side
  photo (`own:true`, `pos` = object-position); the Wikimedia one is still at grounds/img/old-trafford*.webp. First set:
  United 5-4 Lyon 17 Apr 2025 (id 1361283, four photos) and timeline 1910 (OT100 plaque), 1958 (Munich clock), 1968
  (Trinity statue), 1986 (Ferguson statue). Captions are in all six language files. Source: his Mac's Photos library
  (albums "Manchester - April 2025", "Manchester - April 2026", "MUFC x FCK", "Stadia"); originals exported with
  AppleScript to Pictures/Claude outputs/match-photo-review/originals, converted there with ImageMagick. Not placed yet:
  trophy room and tunnel (no matching timeline event), Copenhagen 8 Nov 2023, the home game of 27 Apr 2026 (opponent
  not confirmed). Photos showing children or close-ups of bystanders are left out.
- 27 Nov (live): four photos on United 2-1 Brentford, 27 Apr 2026 (id 1379305). The
  scoreboard shot is cropped to keep fans' faces out. Contact sheets of all 78 photos from that night are in
  Pictures/Claude outputs/match-photo-review (sheet_Brentford_2026_1/2); alternates he may swap in: nos. 40, 62, 68.
- 2 Dec (live): four photos on Copenhagen 4-3 United, 8 Nov 2023 (id 1126203), taken through the net behind the
  goal at Parken. Contact sheet of all 33 from that night: Pictures/Claude outputs/match-photo-review/sheet_FCK_2023.jpg.
- 14 Dec (live): adaptive layout for foldables and tablets (iPhone Duo pass), no device-specific breakpoint. Hub is two
  columns at 641–899 wide (Duo open upright, iPad mini/iPad portrait); `@media (max-height:520px)` makes the masthead
  scroll away on short screens and the `--mast` setter publishes 0 then; `MU.tabs` rebuilds when the width crosses 640
  and keeps the open section; Ask button clears safe-area insets. 375/402/440/1024/1440 unchanged. Not verified on a real
  Duo or its Safari viewport; fold segments not handled (Safari has no Viewport Segments API).
- 14 Dec (live): pages resumed from the background (Home Screen app, Safari back/forward cache, a Chrome tab left open)
  showed the result from when they were opened — the hub said Leipzig the morning after Palace. mu.js now drops the
  `mu:/api/` sessionStorage answers and reloads when a page comes back after 10+ minutes hidden; `/ask/` is excluded.
- 16 Dec (live): `/api/status` route removed from the Worker (it exposed the API-Football account's owner name and email).
- 17 Dec (live): four ideas from an outside hub mockup, built into the existing design (the mockup itself was rejected:
  Tailwind Play CDN blocked by our CSP, 34 contrast failures, single column at 669 wide). Next-match card: head-to-head
  bar (clubs/<slug>.json `all`) + both sides' league form from standings (`#mcx`, filled in `preview()`); milestones
  get progress bars when rendered with `MUMiles.render(el,next,{bars:true})` (items carry `bar:[cur,from,to]`, from =
  previous round number via `PREV`; runs use the record length); `#pace` styled as a note; Explore has All / Matchday /
  Players / History filter buttons (aria-pressed, localStorage `mu:explore`). Min-heights raised (#matchSheet 480/470,
  #msSheet 520/530). New i18n strings: Head-to-head, League form, Explore by section.
- The weekly data refresh task runs Tuesdays 05.31 Stockholm, so archive pages (clubs, players, comebacks) lag a
  weekend game until then; live pages (hub, season, match) are current from the feed.

## Next task

None in progress. Season page (competition tabs, CL, Earlier button) merged to `main` 1 Nov 2026.
Pick from the open items below.

## Open items after that

- Languages: Richard to review the Irish (`tools/data/i18n/ga.json`); any page text added from now on needs entries in
  all six `<lang>.json` files (`build.py --missing`). Leftovers seen: club-page record sentence, Season-page pace
  sentence, youth "First appearance this season…" line, player-page "{N} to {M}. Appearances from…" note.
- Dictionary in `<head>` is ~230 KB raw (~60 KB gzip) for non-English visitors: split per page if LCP suffers.

- Server-render the hub's match card in the Worker (homepage mobile LCP 3.9 s is the
  last red Lighthouse number).
- Release-check skill (`/manutd-release`).
- Google Analytics: EEA/UK visitors only count after Accept, so GA shows few visits. Richard chose to add Cloudflare Web
  Analytics (cookieless) alongside: waiting for him to enable it in the dashboard (automatic setup, or send the snippet).
- Four archive matches still without scorers (1935 Bradford, 1954 Burnley, 1969
  Birmingham, 1986 West Ham) — labelled on player pages; need a non-Wikipedia source.
- iOS 26 draws a glass scrim under the status bar in the Home Screen app; status-bar
  style is `default`; Apple's bug, nothing more to do. Richard uses Reduce Transparency.
- First look at GA after a week; watch Tuesday's Roma alerts (first live run of goal
  reconciliation in the cron).

## Working notes that aren't in CLAUDE.md yet

- Production deploys: push to `main`; Cloudflare builds in ~60–90 s. Verify with
  `until curl … | grep -q <marker>; do sleep 10; done`, never chained sleeps.
- `node --check` passes some things esbuild rejects (a `//` comment mid-line once
  swallowed two `else if` branches and broke the build); run
  `npx -y esbuild@0.24.0 worker.js --format=esm --log-level=error --outfile=/tmp/x.js`
  before pushing `worker.js`.
- The Season page has an element `#pl` (the league table); the games list is
  `#plGames` — don't reuse `#pl`.
- Cloudflare Workers Builds builds non-production branches of `site1` as previews
  (not routed). The dev Worker's branch is set in its Settings → Builds.
- Richard pasted an API key into the previous chat; it was used once locally and never
  stored. He was told to rotate it; the Worker secret should be a fresh key.
