import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  risks: [],
  selectedRisk: null,
};

const riskSlice = createSlice({
  name: "risk",
  initialState,
  reducers: {
    setRisks: (state, action) => {
      state.risks = action.payload;
    },

    selectRisk: (state, action) => {
      state.selectedRisk = action.payload;
    },
  },
});

export const {
  setRisks,
  selectRisk,
} = riskSlice.actions;

export default riskSlice.reducer;