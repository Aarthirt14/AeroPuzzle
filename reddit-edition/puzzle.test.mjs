import test from 'node:test';import assert from 'node:assert/strict';import {puzzle,move,solved,verify} from './src/puzzle.mjs';
test('daily deterministic permutations',()=>{for(const n of [3,4,5]){const b=puzzle('2026-12-04',n);assert.deepEqual(b,puzzle('2026-12-04',n));assert.equal(new Set(b).size,n*n);assert.equal(solved(b),false);}});
test('legal and illegal moves',()=>{const b=[1,2,3,4,5,6,7,8,0];assert.equal(move(b,0,3),false);assert.equal(move(b,7,3),true);assert.equal(move(b,8,3),true);assert.ok(solved(b));});
test('reject fraudulent submissions',()=>{assert.equal(verify('2026-12-04',3,[]),false);assert.equal(verify('2026-12-04',2,[]),false);assert.equal(verify('2026-12-04',3,[99]),false);});
