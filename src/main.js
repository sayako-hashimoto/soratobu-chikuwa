
import './style.css'

// お題データ
const scenes = [
  {
    title: 'プリンとネズミの謝罪会見',
    text: '公園のベンチに座っている巨大なプリン。\n\n隣では小さなスーツ姿のネズミが、真剣に謝罪している。\n\nプリンは腕組みして許す気がない。'

  },
  {
    title: 'タコの自動車教習所',
    text: 'タコが自動車教習所に入校した。\n\n教官は困っている。\n\nタコは真剣な顔でハンドルを握っているが、8本の足が全部ペダルに伸びている。'
  },
  {
    title: '冷蔵庫の中の会議',
    text: '深夜の冷蔵庫。\n\nミカンたちが集まって緊急会議を開いている。\n\n議題は「誰が一番先に食べられるか」。\n\n隅でヨーグルトが泣いている。'
  },
  {
    title: '大根、肉まんを買う',
    text: '全身タイツを着た大根がコンビニに入ってきた。\n\n肉まんを注文したが、店員に野菜コーナーを案内されている。'
  },
  {
    title: 'ハトの時計修理',
    text: '夜中の公園で、ハトが鳩時計を修理している。\n\n時計の中から出てきたハトが、なぜかものすごく怒っている。'
  },
  {
    title: 'ライオン、美容院へ',
    text: '美容院にやってきたライオン。\n\n「今日は思い切って短めで」と注文した。\n\n美容師はハサミを持ったまま固まっている。'
  },
  {
    title: '餃子のベランダ',
    text: '巨大な餃子がマンションのベランダに座っている。\n\n下の階の住人が、毎朝お茶を出しているらしい。'
  },
  {
    title: '食パンの街',
    text: '巨大な食パンが街を歩いている。\n\n頭の上には小さなバターが乗っていて、必死にしがみついている。'
  },
  {
    title: 'カエルのピアノ発表会',
    text: 'ステージの上で、カエルがピアノを弾いている。\n\n観客はみんなカタツムリで、拍手が遅すぎてカエルが困っている。'
  },
  {
    title: '深夜のコンビニ',
    text: '深夜2時。コンビニのレジに、全身タイツを着た大根が並んでいる。\n\n大根は肉まんを買おうとしているが、財布がないことに気づいた。\n\nその後ろでは、カニが店員にポイントカードを差し出している。'
  }
]

let previousIndex = -1

// 画面
document.querySelector('#app').innerHTML = `
  <main class="app">
    <header class="header">
      <h1>空飛ぶチクワ</h1>
      <p class="description">
        嫌なことが頭から離れないときに押してみよう。
      </p>
      <p class="lets-go">
        想像してみて
      </p>
    </header>

    <section class="scene-card" id="scene-card" hidden>
      <p id="scene-text"></p>
    </section>

    <div class="buttons">
      <button id="draw-button">
        緊急ボタン！
      </button>
    </div>

    <p class="hint" id="hint">
      何も考えずに、押してみよう。
    </p>

    <footer>
      空飛ぶチクワ ・ ちょっと笑って、ひと休み。
    </footer>
  </main>
`

const card = document.querySelector('#scene-card')
const text = document.querySelector('#scene-text')
const drawButton = document.querySelector('#draw-button')
const hint = document.querySelector('#hint')

// ボタンを押したら、新しい話を表示
function drawScene() {
  let index

  do {
    index = Math.floor(Math.random() * scenes.length)
  } while (index === previousIndex)

  previousIndex = index

  const scene = scenes[index]

  text.textContent = scene.text

  card.hidden = false
  hint.textContent = 'ちょっと別の世界に寄り道中。'
}

drawButton.addEventListener('click', drawScene)
