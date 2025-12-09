import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  token: null,
  permissions: [],
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.token = action.payload.token
      state.permissions = action.payload.permissions ?? []
    },
    clearCredentials: (state) => {
      state.token = null
      state.permissions = []
    },
  },
})

export const { setCredentials, clearCredentials } = authSlice.actions
export const selectAuthToken = (state) => state.auth.token
export const selectPermissions = (state) => state.auth.permissions

export default authSlice.reducer
