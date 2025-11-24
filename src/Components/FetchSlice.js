import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchComments = createAsyncThunk(
  "users/fetchComments",
  async () => {
    const response = await axios.get(
      "https://fakestoreapi.com/users"
    );
    return response.data;
  }
);


export const FetchSlice = createSlice({
  name: "users",
  initialState: {
    user: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchComments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.user= action.payload;
        state.loading = false;
      })
      .addCase(fetchComments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default FetchSlice.reducer;
