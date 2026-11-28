import { z } from 'zod';
import data from '../../data/results.json';
import { games } from './schedule-data';
const tournamentResultsSource =
  'https://my.200x85.com/tournaments/1a0a158e-5bf4-4e1e-93a9-01bb7e7963ba/teams/9c6bb9c7-6cd7-4c89-aa89-2389e369497a';
const count = z.number().int().nonnegative();
const schema = z
  .object({
    gameId: z.string(),
    status: z.enum(['final', 'in-progress']),
    overtime: z.boolean().optional(),
    awayTeamId: z.string(),
    homeTeamId: z.string(),
    awayScore: count,
    homeScore: count,
    awayShots: count.nullable(),
    homeShots: count.nullable(),
    sourceUrl: z.url(),
    sourcePublishedAt: z.iso.datetime().nullable(),
    observedAt: z.iso.datetime(),
    finalConfirmedBy: z.literal('site-owner').optional(),
  })
  .strict();
export function validateResults(input: unknown) {
  const store = z
    .object({ observations: z.array(schema) })
    .strict()
    .parse(input);
  const seen = new Set<string>();
  for (const result of store.observations) {
    const game = games.find((g) => g.id === result.gameId);
    const key = `${result.gameId}/${result.observedAt}`;
    if (!game || game.homeTeamId !== result.homeTeamId || game.awayTeamId !== result.awayTeamId)
      throw new Error('Result participants must match the scheduled game');
    const moHockeySource =
      game.id === 'crossbar-2026-11-01-home-sting-13u-tier-2'
        ? 'https://www.mohockeyyd.org/division/31114/scoreboard?date=2026-11-01&subseason_id=6128'
        : null;
    if (
      result.sourceUrl !==
      (moHockeySource ??
        (game.id.startsWith('ccm-florida-') ? game.tournament?.sourceUrl : game.tournament ? tournamentResultsSource : null) ??
        `https://gamesheetstats.com/seasons/15220/games/${game.id}?tab=box-score`)
    )
      throw new Error('Result must reference its official results source');
    if (seen.has(key)) throw new Error('Duplicate result observation');
    seen.add(key);
    if (
      Date.parse(result.observedAt) > Date.now() + 60000 ||
      (game.startsAt && result.observedAt < game.startsAt) ||
      (result.sourcePublishedAt && result.sourcePublishedAt > result.observedAt)
    )
      throw new Error('Invalid result observation time');
  }
  return store.observations;
}
// Later verified corrections supersede earlier observations without erasing them.
export const results = new Map(
  validateResults(data)
    .sort((a, b) => a.observedAt.localeCompare(b.observedAt))
    .map((result) => [result.gameId, result]),
);
