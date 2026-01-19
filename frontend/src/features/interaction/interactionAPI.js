import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const logInteraction = createAsyncThunk(
  "interaction/log",
  async (payload) => {
    const res = await axios.post(
      "http://127.0.0.1:8000/api/interactions/log",
      payload
    );
    return res.data;
  }
);
