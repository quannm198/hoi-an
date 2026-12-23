export class Journey {
  stage: 'exploring' | 'guided' | 'arrived' = 'exploring'
  listen() { if (this.stage === 'exploring') this.stage = 'guided' }
  arrive() {
    if (this.stage !== 'guided') return false
    this.stage = 'arrived'
    return true
  }
}
