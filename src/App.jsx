
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem('todo-tasks')) || []
  } catch {
    return []
  }
})

useEffect(() => {
  localStorage.setItem('todo-tasks', JSON.stringify(tasks))
}, [tasks])

  function addTask() {
    if (task.trim() === '') return

    setTasks([...tasks, { id: Date.now(), text: task, completed: false }])
    setTask('')
  }

  function toggleTask(id) {
    setTasks(tasks.map(item =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    ))
  }

  function deleteTask(id) {
    setTasks(tasks.filter(item => item.id !== id))
  }

  return (
    <div className="app">
      <h1>My To-Do List</h1>
      <p>Organize your daily tasks</p>

      <div className="task-input">
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul>
        {tasks.map(item => (
          <li key={item.id}>
            <label className={item.completed ? 'completed' : ''}>
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => toggleTask(item.id)}
              />
              {item.text}
            </label>

            <button onClick={() => deleteTask(item.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <p>Total tasks: {tasks.length}</p>
    </div>
  )
}

export default App
