import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "../Components/TodoSlice"
import FetchSliceReducer from "../Components/FetchSlice"


export const store = configureStore({
    reducer :{
        todos : todosReducer,
        user : FetchSliceReducer,
    }
});