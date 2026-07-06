import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  complianceList: [],
  loading: false,
  selectedCompliance: null,
};

const complianceSlice = createSlice({
  name: "compliance",
  initialState,
  reducers: {
    setComplianceData: (state, action) => {
      state.complianceList = action.payload;
    },

    selectCompliance: (state, action) => {
      state.selectedCompliance = action.payload;
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  setComplianceData,
  selectCompliance,
  setLoading,
} = complianceSlice.actions;

export default complianceSlice.reducer;