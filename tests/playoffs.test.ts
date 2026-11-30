import { test } from 'node:test';
import assert from 'node:assert/strict';
import { raceRows, scenario, type RaceRow } from '../src/lib/playoffs';
import type { Game } from '../src/lib/schedule';
const game = (id:string, homeTeamId:string, awayTeamId:string, kind:Game['kind']='league'):Game => ({id,homeTeamId,awayTeamId,kind,status:'scheduled',date:'2027-01-01',startsAt:null,venue:'Rink',gameNumber:id});
test('remaining points use official GP and exclude non-league and cancelled games',()=>{
  const cancelled={...game('4','k','r'),status:'cancelled' as const};
  const [row]=raceRows([{teamId:'k',position:7,points:13,gp:1}],[game('1','k','r'),game('2','r','k'),game('3','k','r','tournament'),cancelled]);
  assert.equal(row.remaining,1);assert.equal(row.max,15);
});
test('regulation win denies rival points while overtime win permits a loser point',()=>{
  const rows:RaceRow[]=[{teamId:'k',position:7,points:13,gp:16,remaining:2,max:17},{teamId:'r',position:8,points:11,gp:16,remaining:2,max:15}];
  const games=[game('1','k','r'),game('2','r','k')];
  const regulation=scenario(rows,games,{'1':'rw','2':'rw'},'k');
  const overtime=scenario(rows,games,{'1':'ow','2':'ow'},'k');
  assert.equal(regulation.points,17);assert.equal(regulation.rivals[0].ceiling,11);
  assert.equal(overtime.points,17);assert.equal(overtime.rivals[0].ceiling,13);
});
test('tied ceilings are not safe; five strictly lower rivals guarantee top eight in 13-team field',()=>{
  const own:RaceRow={teamId:'k',position:7,points:20,gp:24,remaining:0,max:20};
  const rivals=Array.from({length:12},(_,i)=>({teamId:`r${i}`,position:i+1,points:i<5?19:20,gp:24,remaining:0,max:i<5?19:20}));
  assert.equal(scenario([own,...rivals],[],{},'k').guaranteed,true);
  rivals[0].points=20;rivals[0].max=20;
  assert.equal(scenario([own,...rivals],[],{},'k').guaranteed,false);
  assert.equal(scenario([own,...rivals],[],{},'k').excluded,false);
  rivals.slice(0,8).forEach(r=>r.points=21);
  assert.equal(scenario([own,...rivals],[],{},'k').excluded,true);
});
