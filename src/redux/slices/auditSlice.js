import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  auditLogs: [],
  loading: false,
};

const auditSlice = createSlice({
  name: "audit",
  initialState,
  reducers: {
    setAuditLogs: (state, action) => {
      state.auditLogs = action.payload;
    },

    clearAuditLogs: (state) => {
      state.auditLogs = [];
    },
  },
});

export const {
  setAuditLogs,
  clearAuditLogs,
} = auditSlice.actions;

export default auditSlice.reducer;