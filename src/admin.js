
import './style.css'

let scenes = []
let currentIndex = -1

const titleInput = document.querySelector('#title')
const textInput = document.querySelector('#text')
const sceneList = document.querySelector('#scene-list')
const previewTitle = document.querySelector('#preview-title')
const previewText = document.querySelector('#preview-text')
const status = document.querySelector('#status')

const newButton = document.querySelector('#new-button')
const deleteButton = document.querySelector('#delete-button')
const downloadButton = document.querySelector('#download-button')

// scenes.jsonを読み込む
async function loadScenes() {
  const url = import.meta.env.BASE_URL + 'scenes.json'

  try {
    status.textContent = '読み込み中...'

    const response = await fetch(url)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${url}`)
    }

    scenes = await response.json()

    if (!Array.isArray(scenes)) {
      throw new Error('JSONの形式が配列ではありません')
    }

    renderList()

    if (scenes.length > 0) {
      selectScene(0)
      status.textContent = `${scenes.length}件のシーンを読み込みました。`
    } else {
      status.textContent = 'シーンがありません。新規追加してください。'
    }

  } catch (error) {
    status.textContent = '読み込みエラー：' + error.message
    console.error(error)
  }
}

// 一覧を表示
function renderList() {
  sceneList.innerHTML = ''

  scenes.forEach((scene, index) => {
    const item = document.createElement('div')
    item.className = 'scene-item'

    if (index === currentIndex) {
      item.classList.add('active')
    }

    const name = document.createElement('span')
    name.className = 'scene-name'
    name.textContent = `${String(index + 1).padStart(3, '0')}  ${scene.title || 'タイトルなし'}`

    const button = document.createElement('button')
    button.className = 'secondary'
    button.textContent = '編集'
    button.addEventListener('click', () => selectScene(index))

    item.append(name, button)
    sceneList.appendChild(item)
  })
}

// シーンを選択
function selectScene(index) {
  currentIndex = index

  const scene = scenes[index]

  titleInput.value = scene.title || ''
  textInput.value = scene.text || ''

  updatePreview()
  renderList()
}

// プレビュー更新
function updatePreview() {
  previewTitle.textContent = titleInput.value || 'タイトル'
  previewText.textContent = textInput.value || 'ここに本文が表示されます。'
}

// 入力内容をデータに反映
let statusTimer

function updateScene() {
  if (currentIndex < 0) return

  scenes[currentIndex].title = titleInput.value
  scenes[currentIndex].text = textInput.value

  updatePreview()
  renderList()

  status.textContent = '編集中...'

  clearTimeout(statusTimer)

  statusTimer = setTimeout(() => {
    status.textContent = '保存しました'
  }, 1000)
}


titleInput.addEventListener('input', updateScene)
textInput.addEventListener('input', updateScene)

// 新規追加
newButton.addEventListener('click', () => {
  scenes.push({
    title: '',
    text: ''
  })

  selectScene(scenes.length - 1)
  titleInput.focus()

  status.textContent = '新しいシーンを追加しました。'
})

// 削除
deleteButton.addEventListener('click', () => {
  if (currentIndex < 0) return

  if (!confirm('このシーンを削除しますか？')) return

  scenes.splice(currentIndex, 1)

  if (scenes.length > 0) {
    selectScene(Math.min(currentIndex, scenes.length - 1))
  } else {
    currentIndex = -1
    titleInput.value = ''
    textInput.value = ''
    updatePreview()
    renderList()
  }

  status.textContent = '削除しました。'
})

// JSONをダウンロード
downloadButton.addEventListener('click', () => {
  const json = JSON.stringify(scenes, null, 2)

  const blob = new Blob(
    [json],
    { type: 'application/json' }
  )

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = 'scenes.json'
  link.click()

  setTimeout(() => URL.revokeObjectURL(url), 1000)

  status.textContent = 'scenes.json をダウンロードしました。'
})

// 起動
loadScenes()
