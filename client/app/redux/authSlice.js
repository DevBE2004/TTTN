const { createSlice } = require("@reduxjs/toolkit");

const authSlice = createSlice({
  name: "auth",
  initialState: {
    isAuthenticated: false,
    current: null,
  },
  reducers: {
    signIn(state, actions) {
      state.isAuthenticated = actions.payload.isAuthenticated;
      state.current = actions.payload.current;
    },
    signOut(state) {
      state.isAuthenticated = false;
      state.current = null;
    },
  },
});
export const { signIn, signOut } = authSlice.actions;
export default authSlice.reducer;
