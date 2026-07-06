import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  vendors: [],
  selectedVendor: null,
};

const vendorSlice = createSlice({
  name: "vendor",
  initialState,
  reducers: {
    setVendors: (state, action) => {
      state.vendors = action.payload;
    },

    selectVendor: (state, action) => {
      state.selectedVendor = action.payload;
    },
  },
});

export const {
  setVendors,
  selectVendor,
} = vendorSlice.actions;

export default vendorSlice.reducer;