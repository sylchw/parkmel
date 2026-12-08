import {describe,it,expect} from 'vitest';
import {nearestStreetHit,sideOffset} from '../../src/lib/map/map-hit';
const project=([x,y]:[number,number])=>({x,y});
describe('street side selection',()=>{
 it('selects the closest painted side regardless of feature order and snaps to its geometry',()=>{
  const lines=[{id:'other',side:'right' as const,coordinates:[[0,30],[100,30]]},{id:'right',side:'right' as const,coordinates:[[0,0],[100,0]]},{id:'left',side:'left' as const,coordinates:[[0,0],[100,0]]}];
  expect(nearestStreetHit(lines,{x:60,y:-6},16,project)).toMatchObject({id:'left',coordinate:[60,0]});
  expect(nearestStreetHit(lines,{x:60,y:6},16,project)).toMatchObject({id:'right',coordinate:[60,0]});
 });
 it('clamps to a section boundary rather than pointing beyond it',()=>{
  const hit=nearestStreetHit([{id:'short',side:'right',coordinates:[[0,0],[10,0]]}],{x:30,y:6},16,project);
  expect(hit?.coordinate).toEqual([10,0]);
 });
 it('uses the same exponential zoom spacing as the map paint',()=>{expect(sideOffset(16)).toBe(6);expect(sideOffset(17)).toBeCloseTo(6+16/3);expect(sideOffset(18)).toBe(22);});
});
