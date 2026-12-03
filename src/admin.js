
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
  try {
    const response = await fetch(
      import.meta.env.BASE_URL + 'scenes.json'
    )

    if (!response.ok) {
      throw new Error('物語データを読み込めません')
    }

    scenes = await response.json()

    if (!Array.isArray(scenes)) {
      throw new Error('データの形式が正しくありません')
    }

    renderList()

    if (scenes.length > 0) {
      selectScene(0)
    } else {
      status.textContent = 'シーンがありません。新規追加してください。'
    }

  } catch (error) {
    status.textContent = '読み込みエラー：' + error.message
  }
}

// 一覧を表示
function renderList() {
  sceneList.innerHTML = ''

  scenes.forEach((scene, index) => {
    const button = document.createElement('button')

    button.className = 'scene-item'
    if (index === currentIndex) {
      button.classList.add('active')
    }

    button.textContent = scene.title || 'タイトルなし'
    button.addEventListener('click', () => selectScene(index))

    sceneList.appendChild(button)
  })
}

// シーンを選択
function selectScene(index) {
  currentIndex = index

  const scene = scenes[index]

  titleInput.value = scene.title
  textInput.value = scene.text

  updatePreview()
  renderList()
}

// プレビュー更新
function updatePreview() {
  previewTitle.textContent = titleInput.value || 'タイトル'
  previewText.textContent = textInput.value || 'ここに本文が表示されます。'
}

// 入力内容をデータに反映
function updateScene() {
  if (currentIndex < 0) return

  scenes[currentIndex].title = titleInput.value
  scenes[currentIndex].text = textInput.value

  updatePreview()
  renderList()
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

loadScenes()
