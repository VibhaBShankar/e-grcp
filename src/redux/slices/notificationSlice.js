import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  notifications: [],
  unreadCount: 0,
};

const notificationSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    setNotifications: (state, action) => {
      state.notifications = action.payload;
      state.unreadCount = action.payload.filter(
        (item) => !item.read
      ).length;
    },

    markAllAsRead: (state) => {
      state.notifications.forEach((item) => {
        item.read = true;
      });
      state.unreadCount = 0;
    },
  },
});

export const {
  setNotifications,
  markAllAsRead,
} = notificationSlice.actions;

export default notificationSlice.reducer;