import { useState } from 'react'

function App() {
  const [records, setRecords] = useState([])
  const [learningContent, setLearningContent] = useState('')
  const [learningTime, setLearningTime] = useState(0)
  const [error, setError] = useState('')
  const totalTime = records.reduce((total, record) => total + record.time, 0)

  function handleSubmit(event) {
    event.preventDefault()

    if (!learningContent.trim() || learningTime === '') {
      setError('学習内容と学習時間を入力してください。')
      return
    }

    setRecords([
      ...records,
      { title: learningContent.trim(), time: learningTime },
    ])
    setError('')
    setLearningContent('')
    setLearningTime(0)
  }

  return (
    <main>
      <h1>学習記録一覧</h1>
      <p>合計学習時間：{totalTime}時間</p>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="learning-content">学習内容</label>
          <input
            id="learning-content"
            type="text"
            value={learningContent}
            onChange={(event) => setLearningContent(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="learning-time">学習時間</label>
          <input
            id="learning-time"
            type="number"
            value={learningTime}
            onChange={(event) =>
              setLearningTime(
                event.target.value === ''
                  ? ''
                  : Number.parseInt(event.target.value, 10),
              )
            }
          />
        </div>

        <p>入力内容：{learningContent}／{learningTime}時間</p>
        {error && <p role="alert">{error}</p>}
        <button type="submit">登録</button>
      </form>

      <ul>
        {records.map((record, index) => (
          <li key={index}>
            {record.title}：{record.time}時間
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
