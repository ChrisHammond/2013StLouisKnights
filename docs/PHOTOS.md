# RainbowMarks game galleries

The Photos navigation item, homepage, and Knights profile link to the RainbowMarks season collection. Three public August galleries were verified September 18, 2026. These games are outside the current league schedule, so their `gameId` values are null. The August 15 URL really contains `String`; preserve that spelling.

To add a published gallery, append its title, game date, exact public URL, and GameSheet game ID to `data/photos.json`, then update `verifiedAt`. Verify the opponent and date, plus time or home/away for doubleheaders. Multiple galleries may reference the same game. If the match is uncertain, use `gameId: null`; the gallery still appears on the Photos page.

Run `npm test` and `npm run build`, then commit and push. Validation rejects duplicate URLs and mappings to a different date or a game without the Knights. Schedule cards display explicitly matched galleries after the scheduled start; cancelled and postponed games are excluded. A published gallery is required; links are never invented.

The index is curated, not automatically discovered. Add newly published gallery URLs to the JSON to show them individually. The collection link always leads to RainbowMarks, where newer galleries can be found immediately. An approved SmugMug feed could automate discovery later. Photos remain hosted by RainbowMarks and are not copied into this project.

The November directory loads its gallery list dynamically. An HTTP 200 response without a gallery link in the initial HTML does not establish that the gallery is absent. Use the rendered browser gallery list and verify its dated opponent link before recording a missing-media check.

November 29: Added the November 28 Eagles game (2952375). The published gallery title and URL say 11-29-2026, while the rendered photo captions explicitly identify Knights versus Eagles on 11-28-2026 at Maryville UHC. The mapping follows the photo captions and scheduled game date. The owner subsequently corrected the gallery title and URL to 11-28-2026; the portal now uses that verified corrected URL.

December 14 Florida gallery review: Checked all four published December gallery destinations in the rendered browser. Texas Tigers (December 12, game 7) and Hampton Roads Whalers (December 11, game 4) match their photo captions. Added the newly published December 12 NH Avalanche gallery to playoff game 11; preserve the actual URL spelling `Avalance`. The gallery titled “New Hampshire Avalanche 12-11-2026” shows Whalers photo captions and the same green/white opponent cover as the Whalers gallery. Removed its incorrect association with Avalanche pool game 3 and withheld that gallery from the curated index pending source correction. No Wilmette December 13 gallery appears in the December directory. Friday Avalanche and Sunday Wilmette remain without verified gallery links.
