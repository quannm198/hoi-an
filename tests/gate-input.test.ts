import assert from 'node:assert/strict'
import test from 'node:test'
import {Input} from '../src/player/input.ts'

test('west gate i45–i54 taps between animation frames reach movement',()=>{
  globalThis.window=new EventTarget()
  globalThis.document=new EventTarget()
  const input=new Input({}, {querySelector:()=>({style:{}})},()=>{})
  input.enabled=true
  const codes=[...Array.from({length:20},(_,i)=>i%2?'KeyD':'KeyW')]
  for(const [key,count] of [['KeyA',6],['KeyD',10],['KeyD',20],['KeyD',6],['KeyW',20],['KeyS',6],['KeyD',20],['ArrowRight',20],['KeyD',30]])codes.push(...Array(count).fill(key))
  let steps=0
  for(const code of codes){
    for(const type of ['keydown','keyup'])window.dispatchEvent(Object.assign(new Event(type),{code,key:code}))
    const m=input.movement()
    if(Math.hypot(m.x,m.z)>0)steps++
    assert.deepEqual(input.movement(),{x:0,z:0})
  }
  assert.equal(steps,codes.length)
})
