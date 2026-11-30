import type { StandingsSnapshot } from './schema';
import type { Game } from './schedule';

export const outcomes = {
  rw: { label: 'Regulation win', us: 2, them: 0 },
  ow: { label: 'Overtime win', us: 2, them: 1 },
  tie: { label: 'Tie', us: 1, them: 1 },
  ol: { label: 'Overtime loss', us: 1, them: 2 },
  loss: { label: 'Regulation loss', us: 0, them: 2 },
} as const;
export type Outcome = keyof typeof outcomes;
export type RaceRow = { teamId: string; position: number; points: number; gp: number; remaining: number; max: number };
export function raceRows(rows: Pick<StandingsSnapshot['rows'][number], 'teamId' | 'position' | 'points' | 'gp'>[], games: Game[]): RaceRow[] {
  return rows.map(r => {
    // GP is authoritative even when a historical score is missing locally.
    const total = games.filter(g => g.kind === 'league' && g.status !== 'cancelled' && [g.homeTeamId, g.awayTeamId].includes(r.teamId)).length;
    const remaining = Math.max(0, total - r.gp);
    return { ...r, remaining, max: r.points + remaining * 2 };
  });
}
export function scenario(rows: RaceRow[], games: Game[], picks: Record<string, Outcome>, teamId = 'st-louis-knights') {
  const own = rows.find(r => r.teamId === teamId)!;
  let earned = 0;
  const awarded = new Map<string, number>();
  const played = new Map<string, number>();
  for (const game of games) {
    const pick = picks[game.id];
    if (!pick || ![game.homeTeamId, game.awayTeamId].includes(teamId)) continue;
    const opponent = game.homeTeamId === teamId ? game.awayTeamId : game.homeTeamId;
    earned += outcomes[pick].us;
    awarded.set(opponent, (awarded.get(opponent) ?? 0) + outcomes[pick].them);
    played.set(opponent, (played.get(opponent) ?? 0) + 1);
  }
  const points = own.points + earned;
  const rivals = rows.filter(r => r.teamId !== teamId).map(r => {
    const floor = r.points + (awarded.get(r.teamId) ?? 0);
    const left = Math.max(0, r.remaining - (played.get(r.teamId) ?? 0));
    return { ...r, floor, left, ceiling: floor + left * 2, allowance: points - 1 - floor };
  });
  const below = rivals.filter(r => r.ceiling < points).length;
  const above = rivals.filter(r => r.floor > points).length;
  return { points, earned, rivals, below, above, guaranteed: below >= rows.length - 8, excluded: above >= 8 };
}
