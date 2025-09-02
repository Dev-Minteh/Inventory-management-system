import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className='flex min-h-screen'>
      <aside className='w-64 bg-gray-800 text-white p-4'>
        <h2 className='text-2xl font-bold mb-4'>Sidebar</h2>
        <nav>
          <ul>
            <li className='mb-2'><a href="#" className='hover:underline'>Home</a></li>
            <li className='mb-2'><a href="#" className='hover:underline'>About</a></li>
            <li className='mb-2'><a href="#" className='hover:underline'>Services</a></li>
            <li className='mb-2'><a href="#" className='hover:underline'>Contact</a></li>
          </ul>
        </nav>
      </aside>
      <main className='flex-1 p-6 bg-gray-100'>
        <h1 className='text-3xl font-bold mb-6'>Main Content Area</h1>
        <p>This is where your main content will go.</p>
      </main>
    </div>
  )
}

export default App
