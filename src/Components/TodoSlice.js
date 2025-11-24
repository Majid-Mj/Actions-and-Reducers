import { createSlice } from "@reduxjs/toolkit";



export const TodoSlice = createSlice({
    name : "todos",
    initialState :{
        list : []
    },

    reducers : {
        addTodo(state, action){
            state.list.push({
                id : Date.now(),
                text : action.payload,
            })
        },
        removeTodo(state,action){
            state.list = state.list.filter((todo) => todo.id != action.payload)
        }
    }
})

export const  {addTodo,removeTodo} = TodoSlice.actions;
export default TodoSlice.reducer;