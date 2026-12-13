import test from 'node:test';
import assert from 'node:assert/strict';
import {parsePortfolioCsv} from '../src/portfolio.mjs';
test('CSV size is checked in UTF-8 bytes before parsing',()=>{
 assert.throws(()=>parsePortfolioCsv('é'.repeat(1_000_001)),/CSV too large/);
 const fixture='siren,description,proposedCode,observedAt\n123456789,"x,y",01.11Z,2026-12-13';
 assert.equal(parsePortfolioCsv(fixture)[0].description,'x,y');
});
