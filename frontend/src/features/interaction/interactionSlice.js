import { createSlice } from "@reduxjs/toolkit";
import { logInteraction } from "./interactionAPI";

const interactionSlice = createSlice({
  name: "interaction",
  initialState: {
    loading: false,
    result: null,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(logInteraction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logInteraction.fulfilled, (state, action) => {
        state.loading = false;
        state.result = action.payload;
      })
      .addCase(logInteraction.rejected, (state, action) => {
        state.loading = false;
        state.error = "Failed to log interaction";
      });
  },
});

export default interactionSlice.reducer;
