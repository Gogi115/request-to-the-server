import { useEffect, useState } from 'react'
import axios from 'axios'

export default function App() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState(false)

  useEffect(() => {
    axios.get('http://localhost:3001/todos').then((res) => setTodos(res.data))
  }, [])

  const addTodo = () => {
    if (!text.trim()) return
    axios.post('http://localhost:3001/todos', { text }).then((res) => {
      setTodos([...todos, res.data])
      setText('')
    })
  }

  const deleteTodo = (id) => {
    axios.delete(`http://localhost:3001/todos/${id}`).then(() => {
      setTodos(todos.filter((t) => t.id !== id))
    })
  }

  const updateTodo = (id) => {
    const newText = prompt('Новое название')
    if (!newText) return
    axios.put(`http://localhost:3001/todos/${id}`, { text: newText }).then((res) => {
      setTodos(todos.map((t) => (t.id === id ? res.data : t)))
    })
  }

  const filtered = todos
    .filter((t) => t.text.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => (sort ? a.text.localeCompare(b.text) : 0))

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h1>Todo List</h1>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Новое дело" />
      <button onClick={addTodo}>Добавить</button>
      <br />
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Поиск..." />
      <button onClick={() => setSort(!sort)}>{sort ? 'Отключить сортировку' : 'Сортировать'}</button>
      <ul>
        {filtered.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => updateTodo(todo.id)}>Изменить</button>
            <button onClick={() => deleteTodo(todo.id)}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
