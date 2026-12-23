import test from 'node:test'
import assert from 'node:assert/strict'
import {Journey} from '../src/story/journey.ts'
test('arrival requires directions and completes once',()=>{
 const j=new Journey()
 assert.equal(j.arrive(),false)
 j.listen()
 j.listen()
 assert.equal(j.arrive(),true)
 j.listen()
 assert.equal(j.arrive(),false)
 assert.equal(j.stage,'arrived')
})
