import {useDispatch, useSelector} from "react-redux"
import { addTodo,removeTodo } from "./TodoSlice"
import { useState } from "react"


export default function Todo(){
    const [text , setText] = useState("");
    const dispatch = useDispatch();
    const todos= useSelector((state) => state.todos.list)

    const HandleAdd = () =>{
        if(text.trim() === "") return
        dispatch(addTodo(text));
        setText("")
    }


    return(
        <div>
            <h1>ToDo List</h1>
            
            <input
                value={text}
                placeholder="Enter a Todo"
                onChange={(e) => setText(e.target.value)}
            />

            <button onClick={HandleAdd}>ADD</button>

            <ul>
            {todos.map((todo) => (
                <li key={todo.id}>{todo.text}{" "}
                <button onClick={()=> dispatch(removeTodo(todo.id))}>Delete</button>
                </li>
            ))}

            </ul>
        </div>
    )
}