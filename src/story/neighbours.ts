type Offer = 'accept' | 'deliver'

const directions = 'Cháu cứ theo Châu Thượng Văn, qua Nguyễn Thái Học tới ngã tư Trần Phú. Nhìn chếch bên phải, chú mặc áo chàm, đứng cạnh đôi đèn đỏ.'
const message = 'À, gặp bác lái đò thì nhắn giúp chú, cái đèn trên thuyền sửa xong rồi nhé.'

export class Neighbours {
  step: 'idle' | 'tea' | 'news' | 'done' = 'idle'
  private met = { seller: false, maker: false }
  private offer?: Offer

  meet(who: 'seller' | 'maker', arrived: boolean): { text: string, action?: Offer } {
    const familiar = this.met[who]
    this.met[who] = true
    this.offer = undefined

    if (who === 'seller') {
      if (this.step === 'tea') return { text: directions }
      if (this.step !== 'idle') return { text: 'Cháu ghé nghỉ chân chút đi.' }
      if (!arrived) return { text: familiar ? 'Cháu lại ghé đấy à?' : 'Chào cháu, đi dạo sớm thế?' }
      const greeting = familiar ? 'À, cháu lúc nãy! Bà' : 'Chào cháu, bà'
      this.offer = 'accept'
      return { text: `${greeting} nhờ chút được không? Cháu mang giúp bà bát chè này cho chú thợ đèn ở ngã tư Trần Phú và Châu Thượng Văn nhé?`, action: this.offer }
    }

    if (this.step === 'news') return { text: message }
    if (this.step === 'done') return { text: 'Chè bà nấu ngon thật đấy.' }
    if (this.step === 'idle') return { text: familiar ? 'Lại ghé xem chú làm à?' : 'Chào cháu, chú đang uốn nan.' }
    const greeting = familiar ? 'À, cháu quay lại rồi!' : 'Chào cháu!'
    this.offer = 'deliver'
    return { text: `${greeting} Cháu mang chè cho chú đấy à?`, action: this.offer }
  }

  confirm(action: Offer | 'report'): string | undefined {
    if (action === 'report') {
      if (this.step !== 'news') return
      this.step = 'done'
      return 'Cảm ơn con đã nhắn bác. Lát nữa bác ghé lấy đèn.'
    }
    if (!this.offer || action !== this.offer) return
    this.offer = undefined
    if (action === 'accept') {
      this.step = 'tea'
      return directions
    }
    this.step = 'news'
    return `Từ hàng chậu bên kia kênh nhìn sang, mái cầu cong lên một chút ở hai đầu. Hồi mới học uốn nan, chú hay ra đấy ngồi ngắm. ${message}`
  }
}
