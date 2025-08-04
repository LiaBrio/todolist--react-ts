import './App.css'
import Header from './components/Header/Header'
import TodoList from './components/ToDoList/ToDoList'
import AddToDo from './components/AddToDo/AddToDo'
import { useEffect, useState } from 'react'
import { type TodoItem } from './types'


function App() {
  // 修复：强化数组校验，确保todos初始化为数组
  const [todos, setTodos] = useState<TodoItem[]>(() => {
    try {
      const savedTodos = localStorage.getItem('todos');
      if (!savedTodos) {
        return []; // 无数据时返回空数组
      }
      
      const parsed = JSON.parse(savedTodos);
      // 关键：校验是否为数组，不是则返回空数组
      if (!Array.isArray(parsed)) {
        console.error('localStorage中的todos不是数组，已重置为空数组');
        return [];
      }
      
      // 可选：进一步校验数组元素是否符合TodoItem类型（避免脏数据）
      return parsed.filter(item => 
        typeof item === 'object' && 
        'id' in item && 
        'text' in item && 
        'completed' in item
      ) as TodoItem[];
      
    } catch (e) {
      console.error('解析todos失败，已重置为空数组', e);
      return [];
    }
  });

  // 存储逻辑保持不变
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos])

  const handleAddItem = (item: string) => {
    if (item.trim() === '') return
    setTodos(prevTodos => [
      ...prevTodos, 
      { 
        id: prevTodos.length > 0 ? Math.max(...prevTodos.map(t => t.id)) + 1 : 1, 
        text: item, 
        completed: false 
      }
    ])
  }

  const handleToggleComplete = (id: number, completed:boolean) => {
    setTodos(prevTodos => prevTodos.map(todo => 
      todo.id === id ? { ...todo, completed } : todo))
  }

  const onDelete = (id: number) => {
    console.log('删除id:', id)
    if (id === undefined) return
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id))
  }

  return (
    <>
     <div id='root'>
      <Header/>
      <AddToDo handleAddItem={handleAddItem} />
      <TodoList 
        todos={todos}
        onToggleComplete={handleToggleComplete}
        onDelete={onDelete}
      />
     </div>
    </>
  )
}

export default App
