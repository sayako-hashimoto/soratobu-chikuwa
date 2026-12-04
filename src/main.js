import './style.css'

let previousIndex = -1

let scenes = []

async function loadScenes() {
  const response = await fetch(import.meta.env.BASE_URL + 'scenes.json')

  if (!response.ok) {
    throw new Error('物語データを読み込めません')
  }

  scenes = await response.json()
}

// 画面
document.querySelector('#app').innerHTML = `
<nav class="navbar">
  <div class="navbar-inner">

    <a href="./" class="navbar-brand">
      ✦ 空飛ぶチクワ
    </a>
<!--
    <details class="nav-drawer">
      <summary aria-label="メニューを開く">
        <span></span>
        <span></span>
        <span></span>
      </summary>

      <div class="nav-drawer-panel">
        <p class="nav-menu-title">MENU</p>
        <a href="#about">このアプリについて</a>
        <a href="#works">作品一覧</a>
        <a href="#profile">所長プロフィール</a>
      </div>
    </details>
-->
  </div>
</nav>

<main class="app">
    <header class="header">
      <p class="description">
        嫌なことが頭から離れないときに押してみよう。
      </p>
      <p class="lets-go">
        想像してみて
      </p>
    </header>
<div class="chikuwa-stage">
  <img
    class="chikuwa"
    src="/soratobu-chikuwa/chikuwa.png"
    alt="空飛ぶチクワ"
  />
</div>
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

// 流れ星を発生させる
function createSparkles() {
  const chikuwa = document.querySelector('.chikuwa')
  const rect = chikuwa.getBoundingClientRect()

  for (let i = 0; i < 24; i++) {
    const sparkle = document.createElement('span')

    sparkle.className = 'sparkle'
    sparkle.textContent = Math.random() > 0.3 ? '✦' : '✧'

    // チクワの後ろ側に星を並べる
    const progress = i / 24

    const x = rect.left + rect.width * (0.25 + progress * 0.5)
    const y = rect.top + rect.height * (0.35 + progress * 0.3)

    sparkle.style.setProperty('--x', `${x}px`)
    sparkle.style.setProperty('--y', `${y}px`)
    sparkle.style.setProperty('--size', `${10 + Math.random() * 14}px`)

    // 斜め上方向に流れる
    sparkle.style.setProperty('--move-x', `${-30 - Math.random() * 70}px`)
    sparkle.style.setProperty('--move-y', `${-40 - Math.random() * 100}px`)

    // 少しずつ時間差をつける
    sparkle.style.animationDelay = `${progress * 0.35}s`

    document.body.appendChild(sparkle)

    sparkle.addEventListener('animationend', () => {
      sparkle.remove()
    })
  }
}

// ボタンを押したら、新しい話を表示
function drawScene() {
  let index

  do {
    index = Math.floor(Math.random() * scenes.length)
  } while (index === previousIndex)

  previousIndex = index

  const scene = scenes[index]

  // 物語をセット
  text.textContent = scene.text

  // 発射準備
  const chikuwa = document.querySelector('.chikuwa')

  drawButton.disabled = true
  card.hidden = true

  hint.textContent = 'チクワ発射準備……！'

  // 発射！
  createSparkles()
  chikuwa.classList.add('launching')

  // 飛び去ったあとに物語を表示
  setTimeout(() => {
    chikuwa.classList.remove('launching')

    card.hidden = false
    hint.textContent = 'ちょっと別の世界に寄り道中。'

    drawButton.disabled = false

    card.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    })
    
  }, 900)
}

async function init() {
  try {
    await loadScenes()

    drawButton.addEventListener('click', drawScene)

    console.log('物語を読み込みました:', scenes.length)
  } catch (error) {
    console.error(error)
    hint.textContent = 'チクワの物語が読み込めませんでした。'
    drawButton.disabled = true
  }
}

init()