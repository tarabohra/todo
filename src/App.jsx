import { useState } from 'react'
import Landing from './components/landing'

function App() {
  const [count, setCount] = useState(0)

  return <div>
    <Landing />
  </div>

}

export default App
