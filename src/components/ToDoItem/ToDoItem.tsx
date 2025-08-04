import './ToDoItem.css'

import { type TodoItem } from '../../types.ts';
import { useEffect, useState } from 'react';

interface ToDoItemProps {
  todo: TodoItem;
  onToggleComplete:(id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
}

function ToDoItem({ todo, onToggleComplete, onDelete }: ToDoItemProps){

    const [checkbox, setCheckbox] = useState<boolean>(todo.completed);
    useEffect(() => {
        setCheckbox(todo.completed);
    }, [todo.completed]);
    
    function handleChange(id: number, completed: boolean) {
        // setCheckbox(!checkbox);
        console.log(id, completed)
        setCheckbox(!checkbox);
        onToggleComplete(id, completed);
    }

    function handleDel(id: number) {
        console.log('del', id)
        onDelete(id);
    }

    return <ul className="todo-item">
        <li>
            <input 
              type="checkbox" 
              className="todo-item__check"
              checked={checkbox}
              onChange={() => handleChange(todo.id, !checkbox)}
            />
           <span className={checkbox?'sentanceLine':''}>
             {todo.text}
           </span>

           <h3 className="todo-item__delete" onClick={()=>handleDel(todo.id)} >X</h3>
        </li>
    </ul>
}

export default ToDoItem;