import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  isSidebarOpen: true,
  isDarkMode: false,
  notifications: [],
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen
    },
    setSidebarOpen: (state, action) => {
      state.isSidebarOpen = action.payload
    },
    toggleTheme: (state) => {
      state.isDarkMode = !state.isDarkMode
    },
    addNotification: (state, action) => {
      state.notifications.push(action.payload)
    },
    removeNotification: (state, action) => {
      state.notifications = state.notifications.filter((item) => item.id !== action.payload)
    },
  },
})

export const { toggleSidebar, setSidebarOpen, toggleTheme, addNotification, removeNotification } =
  uiSlice.actions
export const selectIsSidebarOpen = (state) => state.ui.isSidebarOpen
export const selectIsDarkMode = (state) => state.ui.isDarkMode
export const selectNotifications = (state) => state.ui.notifications

export default uiSlice.reducer
