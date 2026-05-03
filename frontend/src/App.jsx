import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <>
    {
      <section id="title-center">
        <p>Milin Project</p>
      </section>
    }
    {/* {
      <div className='app-container'>
        <NavBar />
      </div>
    } */}
    {
      <section id="center">
        <p>{count}</p>
        <button onClick={increment}>increment</button>
        <button onClick={decrement}>decrement</button>
      </section>
    }
    </>
  )
}

export default App
