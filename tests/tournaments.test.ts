import test from 'node:test';
import assert from 'node:assert/strict';
import store from '../data/tournaments.json';
import { mergeTournament, tournamentSchema } from '../src/lib/tournaments';
import { centralInstant, type Game } from '../src/lib/schedule';
test('Chicago tournament times use Central standard time and preserve home/visitor assignment', () => {
  const games = mergeTournament([], store);
  assert.equal(games.length, store.games.length);
  assert.equal(games[0].startsAt, centralInstant('2026-11-06', 9, 30));
  assert.equal(games[0].awayTeamId, 'st-louis-knights');
  assert.equal(games[1].homeTeamId, 'st-louis-knights');
  assert.equal(games[2].tournament?.opponent, 'St. Jude Knights');
  assert.ok(games.every((g) => g.kind === 'tournament'));
});
test('confirmed games replace matching day blocks but retain an unassigned Sunday bracket day', () => {
  const blocks = ['2026-11-06', '2026-11-07', '2026-11-08'].map(
    (date) =>
      ({
        id: 'crossbar-' + date,
        date,
        startsAt: null,
        homeTeamId: 'st-louis-knights',
        awayTeamId: 'crossbar-opponent',
        gameNumber: '',
        venue: 'TBD',
        kind: 'tournament',
        status: 'scheduled',
        crossbar: { opponent: 'CCM World Invite', label: 'Tournament', placeholder: true },
      }) as Game,
  );
  const saturdaySchedule = { ...store, games: store.games.filter((game) => game.date < '2026-11-08') };
  const games = mergeTournament(blocks, saturdaySchedule);
  assert.equal(games.length, saturdaySchedule.games.length + 1);
  assert.equal(games.filter((g) => g.crossbar?.placeholder).length, 1);
  assert.equal(games.find((g) => g.crossbar?.placeholder)?.date, '2026-11-08');
  const fullSchedule = mergeTournament(blocks, store);
  assert.equal(fullSchedule.filter((game) => game.date === '2026-11-08').length, 1);
  assert.equal(fullSchedule.find((game) => game.date === '2026-11-08')?.id, 'ccm-world-2026-50');
  const invalid = structuredClone(store);
  invalid.games[0].startsAt = '2026-11-07T15:00:00.000Z';
  assert.throws(() => tournamentSchema.parse(invalid));
});
import florida from '../data/florida-tournament.json';
test('Florida confirmed pool and playoff games use Eastern time', () => {
  const { fixtures, ...schedule } = florida;
  const games = mergeTournament(mergeTournament([], store), schedule);
  const pool = games.filter(g => g.id.startsWith('ccm-florida-'));
  assert.equal(pool.length, 5);
  assert.equal(pool[0].startsAt, '2026-12-11T13:15:00.000Z');
  assert.equal(pool[0].homeTeamId, 'st-louis-knights');
  assert.equal(pool[1].awayTeamId, 'st-louis-knights');
  assert.equal(pool[2].startsAt, '2026-12-12T17:30:00.000Z');
  assert.equal(pool[4].startsAt, '2026-12-13T14:45:00.000Z');
  assert.equal(fixtures.filter(g => g.round !== 'Pool').length, 4);
  assert.equal(games.filter(g=>g.id.startsWith('ccm-world-')).length, store.games.length);
});

test('Florida source fixtures replace verified Crossbar alias and TBD-time copies only',()=>{
  const {fixtures,...schedule}=florida;
  const copies:Game[]=schedule.games.map(g=>({id:'crossbar-'+g.id,date:g.date,startsAt:g.opponent==='Texas Tigers'?null:g.startsAt,homeTeamId:g.side==='home'?'st-louis-knights':'crossbar-opponent',awayTeamId:g.side==='away'?'st-louis-knights':'crossbar-opponent',gameNumber:'',venue:g.venue,kind:'tournament',status:'scheduled',crossbar:{opponent:g.opponent==='NH Avalanche 2013 Elite'?'NH Avalanche':g.opponent,label:'Tournament',placeholder:true}}));
  const merged=mergeTournament(copies,schedule);
  assert.equal(merged.length,schedule.games.length);
  assert.ok(merged.every(g=>g.id.startsWith('ccm-florida-')));
});
