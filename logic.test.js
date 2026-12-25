import {test} from 'node:test';import assert from 'node:assert/strict';import {settlement,validateUnits,amountToCents} from './logic.js';
const members=[{id:'a',name:'A'},{id:'b',name:'B'},{id:'c',name:'C'}];
test('paisa allocation conserves total and net balances sum to zero',()=>{let r=settlement(members,[{member:'a',units:1},{member:'b',units:1},{member:'c',units:1}],[{member:'a',cents:100}]);assert.equal(r.rows.reduce((n,x)=>n+x.cost,0),100);assert.equal(r.rows.reduce((n,x)=>n+x.balance,0),0);assert.deepEqual(r.rows.map(x=>x.cost),[34,33,33]);});
test('no meals leaves expense unallocated',()=>{let r=settlement(members,[],[{member:'a',cents:250}]);assert.equal(r.rate,null);assert.equal(r.unallocated,250);});
test('amounts and half meal units validated',()=>{assert.equal(amountToCents('12.34'),1234);assert.equal(amountToCents('1.234'),null);assert.equal(amountToCents('-10'),null);assert(validateUnits(2.5));assert(!validateUnits(2.3));});
