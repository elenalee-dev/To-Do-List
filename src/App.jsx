import { useState } from 'react'
import imageOne from './todo1.avif'
import imageTwo from './todo2.avif'
import './App.css'
import { ToDoList } from './ToDoList'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div className="app">
    <div className="container">
      <img className="img" src={imageOne} alt="todo list" width="200px"/>
    </div>
    <div className="container">
      <h1>To-Do List</h1>
    </div>
        <ToDoList />
    <div className="container">
      <img className="img" src={imageTwo} alt="book" width="200px" />
    </div>
   </div>
  )
}

export default App
