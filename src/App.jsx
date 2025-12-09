import { useState } from 'react'
import './App.css'

function handleClick() {
  alert('Button clicked!')
}


function App() {
  return (
    <>

          <div className='p-4 bg-gray-100 rounded-lg shadow-md'>
            <h1 className='text-2xl font-bold'>ComponentName</h1>
          </div>
          <button onClick={handleClick} className='bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded shadow transition duration-200'>
            Click Me
          </button>

          <button onClick={handleClick} className='bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded shadow transition duration-200'>
            Click Me
          </button>

    </>
  )
}

export default App
