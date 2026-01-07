import { useState } from 'react'
import ReactApiDemo from './ReactApiDemo'

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 24 }}>
      <img src="https://react.dev/images/logo.svg" alt="React" width="96" height="96" />
      <h1>React + Vite 已就绪</h1>
      <p>目录：c:\\Users\\Admin\\Desktop\\reactdev</p>
      <button onClick={() => setCount(c => c + 1)} style={{ padding: '8px 12px' }}>
        点击计数：{count}
      </button>
      
      <ReactApiDemo />
    </div>
  )
}
