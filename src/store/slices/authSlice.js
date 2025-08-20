import { createSlice } from "@reduxjs/toolkit";

let storedUser = null;
if (typeof window !== "undefined") {
  try {
    storedUser = JSON.parse(localStorage.getItem("user"));
  } catch (err) {
    storedUser = null;
  }
}

const initialState = {
  user: storedUser || null,
  isAuthenticated: !!storedUser,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    loginSuccess: (state, action) => {
      const user = action.payload;

      // Normalize role: ADMIN / EMPLOYEE
      const role = user.role === "ADMIN" ? "ADMIN" : "EMPLOYEE";

      // Name fallback: Admin = "Admin", Employee = user.name or "Employee"
      const displayName =
        role === "ADMIN"
          ? "Admin"
          : user.name && user.name.trim() !== ""
            ? user.name.trim()
            : "Employee";

      state.user = {
        _id: user._id || " ",
        name: user.name, // <-- updated to use displayName
        email: user.email,
        role: user.role,
        token: user.token || "",
      };

      state.isAuthenticated = true;
      localStorage.setItem("user", JSON.stringify(state.user));
    },

    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload || "Login failed";
    },

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions;
export default authSlice.reducer;
