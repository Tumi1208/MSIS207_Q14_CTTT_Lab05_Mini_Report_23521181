import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import inventoryReducer from './inventorySlice'
import uiReducer from './uiSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    inventory: inventoryReducer,
    ui: uiReducer,
  },
})
