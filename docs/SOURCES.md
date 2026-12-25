# Source verification

Verified September 17–18, 2026. Data files retain exact UTC observation times; the UI displays Central time.

## League and membership

- CSDHL official 2026–27 page: https://www.csdhl.org/recruiting/standings-major-minor-2026-27/181347
- Embedded GameSheet season: **15220**, Central States Developmental Hockey League, 2026–2027.
- Selected division: **Bantam Minor / 81589** (13U, 2013 birth year).
- Regular-season standings: https://gamesheetstats.com/seasons/15220/standings?filter%5Bdivision%5D=81589&filter%5Btype%5D=regular_season
- Official club directory: https://www.csdhl.org/about/members/39951

The normal browser completed its own initial security check without interaction. The source division contained 13 teams, all with GP/W/L/T/OTW/OTL/PTS/GF/GA equal to zero. These facts were captured as a dated browser observation. Source publication time is not supplied and remains null. Official row order is retained but labeled as preseason source order, not competitive rank.

| GameSheet team | Portal team           | GameSheet ID | MHR ID |
| -------------- | --------------------- | ------------ | ------ |
| Blues          | Chicago Blues         | 528177       | 2031   |
| Eagles         | St. Louis Eagles      | 528178       | 27569  |
| Express        | Northern Express      | 528179       | 2146   |
| Hawks          | Chicago Hawks         | 528180       | 2011   |
| Falcons        | Highland Park Falcons | 528181       | 2012   |
| Knights        | St. Louis Knights     | 528182       | 2035   |
| Chargers       | Northwest Chargers    | 528183       | 22799  |
| Ice Dogs       | Vernon Hills Ice Dogs | 528184       | 18862  |
| Sting          | St. Louis Sting       | 528185       | 22800  |
| Sabres         | Naperville Sabres     | 528186       | 2013   |
| Vipers         | Lake County Vipers    | 528187       | 2788   |
| Winnetka       | Winnetka Warriors     | 528188       | 17210  |
| Wilmette       | Wilmette Jr. Trevians | 528189       | 3579   |

GameSheet documents embedding on any website: https://help.gamesheet.app/article/10-scores-schedule-standings-stats-embed-tool . The live embed is supported independently of the snapshot importer. No public supported automation API has been established. Direct HTTP requests returned 403; there is no challenge-bypass implementation.

To enable daily snapshots, arrange a supported feed/export with CSDHL/GameSheet, map it to the strict snapshot schema, and configure `STANDINGS_FEED_URL`. The current generic JSON adapter is complete; provider-specific transport is pending.

## Team links and branding

Club links were matched to the official CSDHL member directory. Homepage links are explicitly labeled **Club site**. Where a current 2013/Bantam Minor/13U link appeared in the club's navigation, that team page was used instead.

- Knights: https://www.stlknightshockey.com/team/244514 (current site navigation; the older `/team/140503` belongs to 2025).
- Official crest: https://crossbar.s3.amazonaws.com/images/stl_knights_logo.png
- Eagles homepage is linked by CSDHL but the first direct HTTP check failed; retain the authoritative club link and recheck availability, rather than inventing a replacement.

## MyHockeyRankings

- Current division: https://www.myhockeyrankings.com/division-info?d=202&y=2026
- Each of the 13 team links was verified in the current division page; season query is `y=2026`.
- Only links and identity mappings were recorded. No MHR ratings or overall records were copied into production data.
- Terms: https://myhockeyrankings.com/terms.php (sections 6b/6c restrict scraping and redisplaying content without written consent).
- Contact: https://myhockeyrankings.com/contact-us

Project policy updated September 29, 2026: the owner removed the blanket requirement to obtain provider permission before importing ratings. Verify source identity, season, numeric ratings, category and publication date; retain attribution and correction history. This project decision is not a statement that MHR granted consent. Do not bypass access controls.

MHR describes a usual Wednesday release cadence, but the specific season timing is not yet verified. Three bounded weekly workflow opportunities are configured provisionally. They remain inactive until schedule verification is recorded in `data/sources.json`.

No backfill is assumed. Historic weeks can only be added from a verified historical source.

## Team logos

All 13 club logos were verified against their corresponding team IDs in the official GameSheet season 15220 / Bantam Minor standings on September 18, 2026. The original CDN images are stored locally in `public/team-logos/` so rendering does not depend on third-party image requests. `data/team-logos.json` records the source page, original image URL, date, and dimensions for every asset. Logos remain the property of their respective clubs and are used only for team identification. The existing official Knights crest remains in the site header and overview banner.

## Native schedules

On September 18, 2026, the embedded schedules were replaced with native game cards using a browser observation of GameSheet season 15220, division 81589, regular-season games. All 156 published games were collected from the visible public schedule, yielding exactly 24 per team. The original row values and venue dictionary are retained in `data/schedule-observations/2026-09-18.json`. The normalized, validated snapshot is in `data/schedule.json`.

Team views now filter the snapshot by explicit home/away team IDs. Times were observed in Central time and normalized to UTC using America/Chicago with daylight saving. No club/Crossbar schedule data is used. No scores are inferred from elapsed dates. The initial next game is Knights at Express, September 19 at 11:20 AM CDT, Oakton Sports Complex, GameSheet ID 2951469.

Automated collection remains unconnected. GameSheet HTTP access is challenged, and no supported feed credentials were supplied. A daily workflow can import a supported normalized JSON feed once configured; without it, it skips without advancing freshness. GameSheet documents team-staff calendar subscriptions through Crossbar's official help: https://help.crossbar.org/en/articles/8652540-importing-from-gamesheet-powered-leagues. Arrange a supported feed/export before enabling unattended collection; do not bypass access controls. The UI states that this is a dated snapshot.

## First ratings observation — September 30, 2026

Captured all 13 numeric ratings from the current CSDHL division page. MHR identifies this as Week 1 in its [release announcement](https://myhockeyrankings.com/news?b=4475), dated September 30. Exact publication time is not supplied and remains null, separately from collection time. The division page does not provide ranks; all rank fields remain null. This is the first observation, so there are no weekly deltas or earlier history. Unattended feed configuration remains pending.

December 25: Week 13 division ratings verified from the public MHR 2026-27 CSDHL 13U AA page. The official MHR social release post dated December 23 links news?b=4523; its text is publicly indexed at https://www.livequote.org/author?bsky_handle=myhockeyrankings.bsky.social . Exact publication time remains null. All 13 values retain source ordering and attribution; collection time is separate.
