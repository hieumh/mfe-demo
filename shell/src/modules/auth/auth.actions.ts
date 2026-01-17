import { AuthActionTypes, type LoginCredentials, type LoginResponse, type AuthError } from './auth.model';

// Action creators
export const loginRequest = (credentials: LoginCredentials) => ({
  type: AuthActionTypes.LOGIN_REQUEST,
  payload: credentials,
});

export const loginSuccess = (response: LoginResponse) => ({
  type: AuthActionTypes.LOGIN_SUCCESS,
  payload: response,
});

export const loginFailure = (error: AuthError) => ({
  type: AuthActionTypes.LOGIN_FAILURE,
  payload: error,
});

export const logoutRequest = () => ({
  type: AuthActionTypes.LOGOUT_REQUEST,
});

export const logoutSuccess = () => ({
  type: AuthActionTypes.LOGOUT_SUCCESS,
});
