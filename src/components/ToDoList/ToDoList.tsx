import ToDoItem from "../ToDoItem/ToDoItem";
import './TodoList.css';
import { type TodoItem } from "../../types.ts";

interface TodoListProps {
  todos: TodoItem[];
  onToggleComplete:(id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
}

function TodoList({ todos, onToggleComplete, onDelete }: TodoListProps){
    console.log(todos)
    return(
        <div className="containBox" >
            
            {todos.map(todo => (
              <ToDoItem key={todo.id} todo={todo}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
              />
            ))}
        </div>
    );
}

export default TodoList;