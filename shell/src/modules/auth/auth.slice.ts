import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { AuthActionTypes, type User, type AuthState } from './auth.model';

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Sync actions
    setCredentials: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.error = null;
    },
    clearCredentials: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login Request
      .addMatcher(
        (action) => action.type === AuthActionTypes.LOGIN_REQUEST,
        (state) => {
          state.isLoading = true;
          state.error = null;
        }
      )
      // Login Success
      .addMatcher(
        (action): action is PayloadAction<{ user: User; token: string }> => 
          action.type === AuthActionTypes.LOGIN_SUCCESS,
        (state, action) => {
          state.isLoading = false;
          state.user = action.payload.user;
          state.token = action.payload.token;
          state.isAuthenticated = true;
          state.error = null;
        }
      )
      // Login Failure
      .addMatcher(
        (action): action is PayloadAction<{ message?: string }> => 
          action.type === AuthActionTypes.LOGIN_FAILURE,
        (state, action) => {
          state.isLoading = false;
          state.error = action.payload?.message || 'Login failed';
        }
      )
      // Logout Request
      .addMatcher(
        (action) => action.type === AuthActionTypes.LOGOUT_REQUEST,
        (state) => {
          state.isLoading = true;
        }
      )
      // Logout Success
      .addMatcher(
        (action) => action.type === AuthActionTypes.LOGOUT_SUCCESS,
        (state) => {
          state.isLoading = false;
          state.user = null;
          state.token = null;
          state.isAuthenticated = false;
          state.error = null;
        }
      );
  },
});

export const { setCredentials, clearCredentials } = authSlice.actions;
export default authSlice.reducer;
