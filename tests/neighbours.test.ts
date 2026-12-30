import test from 'node:test'
import assert from 'node:assert/strict'
import {Neighbours} from '../src/story/neighbours.ts'

test('early greetings remember each visitor independently without spoiling the walk',()=>{
  const n=new Neighbours()
  for(const who of ['seller','maker'] as const){
    const first=n.meet(who,false)
    assert.deepEqual(first,new Neighbours().meet(who,false))
    const again=n.meet(who,false)
    assert.notEqual(first.text,again.text)
    for(const greeting of [first,again]){
      assert.equal(greeting.action,undefined)
      assert.ok(greeting.text.trim())
      assert.doesNotMatch(greeting.text,/mái|Trần Phú|Châu Thượng Văn|mang chè|giao chè/i)
    }
  }
  assert.equal(n.confirm('accept'),undefined)
  assert.equal(n.step,'idle')
  assert.notEqual(n.meet('seller',true).text,new Neighbours().meet('seller',true).text)
})

test('leaving the offer open or declining it never starts a delivery',()=>{
  const n=new Neighbours()
  // @ts-expect-error Simulate a missing action at runtime before any offer.
  assert.equal(n.confirm(undefined),undefined)
  assert.equal(n.step,'idle')
  assert.equal(n.confirm('accept'),undefined)
  const offer=n.meet('seller',true)
  assert.equal(offer.action,'accept')
  assert.match(offer.text,/đèn/i)
  assert.match(offer.text,/Trần Phú/)
  assert.equal(n.meet('maker',true).action,undefined)
  assert.equal(n.confirm('accept'),undefined)
  assert.equal(n.confirm('deliver'),undefined)
  assert.equal(n.confirm('report'),undefined)
  assert.equal(n.step,'idle')
  assert.equal(n.meet('seller',true).action,'accept')
  assert.ok(n.confirm('accept'))
  assert.equal(n.confirm('accept'),undefined)
  assert.equal(n.confirm('deliver'),undefined)
  assert.equal(n.confirm('report'),undefined)
  assert.equal(n.step,'tea')
  const directions=n.meet('seller',true)
  assert.equal(directions.action,undefined)
  assert.match(directions.text,/Châu Thượng Văn.*Nguyễn Thái Học.*Trần Phú/s)
})

test('the maker recognises an earlier visit and repeats the message until reported once',()=>{
  const familiar=new Neighbours(),fresh=new Neighbours()
  familiar.meet('maker',false)
  for(const n of [familiar,fresh]){
    n.meet('seller',true)
    n.confirm('accept')
  }
  const delivery=familiar.meet('maker',true)
  assert.notEqual(delivery.text,fresh.meet('maker',true).text)
  assert.equal(delivery.action,'deliver')
  assert.equal(familiar.step,'tea')
  familiar.meet('seller',true)
  assert.equal(familiar.confirm('deliver'),undefined)
  assert.equal(familiar.meet('maker',true).action,'deliver')
  const story=familiar.confirm('deliver')!
  assert.match(story,/kênh/i)
  assert.match(story,/mái/i)
  assert.equal(familiar.step,'news')
  assert.equal(familiar.confirm('deliver'),undefined)
  const reminder=familiar.meet('maker',true)
  assert.equal(reminder.action,undefined)
  for(const text of [story,reminder.text]){
    assert.match(text,/đèn/i)
    assert.match(text,/sửa|xong/i)
    assert.match(text,/bác|lái đò/i)
  }
  const rest=familiar.meet('seller',true)
  assert.equal(rest.action,'tellSeller')
  assert.doesNotMatch(rest.text,/sửa|nhắn|đã giao/i)
  assert.ok(familiar.confirm('report'))
  assert.equal(familiar.confirm('report'),undefined)
  assert.equal(familiar.meet('seller',true).action,'tellSeller')
  const later=familiar.meet('maker',true)
  assert.equal(later.action,undefined)
  assert.doesNotMatch(later.text,/nhắn|báo tin/i)
  assert.equal(familiar.step,'done')
})

test('the seller learns of delivery only from the visitor, independently of the boat',()=>{
 const n=new Neighbours()
 n.meet('seller',true);n.confirm('accept')
 n.meet('maker',true);n.confirm('deliver')
 const invitation=n.meet('seller',true)
 assert.equal(invitation.action,'tellSeller')
 assert.equal(n.step,'news')
 assert.match(n.confirm('tellSeller')!,/Cảm ơn/)
 assert.equal(n.confirm('tellSeller'),undefined)
 assert.equal(n.step,'news')
 assert.ok(n.confirm('report'))
 assert.equal(n.meet('seller',true).action,undefined)
})
