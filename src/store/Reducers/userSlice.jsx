import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  user: null,   // one single logged-in user
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loaduser: (state, action) => {
      state.user = action.payload
      localStorage.setItem("user", JSON.stringify(action.payload)) // persist
    },
    logoutuser: (state) => {
      state.user = null
      localStorage.removeItem("user")
    },
    updateuser: (state, action) => {
      state.user = { ...state.user, ...action.payload } // merge old + new
      localStorage.setItem("user", JSON.stringify(state.user)) // persist updated user
    },
    deleteuser: (state) => {
      state.user = null
      localStorage.removeItem("user")
      // yahan aap API call bhi kar sakte ho backend ko notify karne ke liye
    }
  }
})

export const { loaduser, logoutuser, updateuser, deleteuser } = userSlice.actions
export default userSlice.reducer
