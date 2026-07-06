import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  requests: [],
  loading: false,
  selectedRequest: null,
};

const procurementSlice = createSlice({
  name: "procurement",
  initialState,
  reducers: {
    setRequests: (state, action) => {
      state.requests = action.payload;
    },

    addRequest: (state, action) => {
      state.requests.push(action.payload);
    },

    selectRequest: (state, action) => {
      state.selectedRequest = action.payload;
    },
  },
});

export const {
  setRequests,
  addRequest,
  selectRequest,
} = procurementSlice.actions;

export default procurementSlice.reducer;