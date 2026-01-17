import { call, put, takeLatest } from 'redux-saga/effects';
import { AuthActionTypes, type AuthError } from './auth.model';
import { loginRequest, loginSuccess, loginFailure, logoutSuccess } from './auth.actions';
import { authService } from './auth.service';

// Saga workers
function* loginSaga(action: ReturnType<typeof loginRequest>) {
  try {
    const response: Awaited<ReturnType<typeof authService.login>> = yield call(
      authService.login,
      action.payload
    );
    yield put(loginSuccess(response));
    localStorage.setItem('token', response.token);
  } catch (error) {
    yield put(loginFailure(error as AuthError));
  }
}

function* logoutSaga() {
  try {
    yield call(authService.logout);
    yield put(logoutSuccess());
    localStorage.removeItem('token');
  } catch (error) {
    // Even if API call fails, logout locally
    yield put(logoutSuccess());
    localStorage.removeItem('token');
  }
}

// Watcher saga
export default function* authSaga() {
  yield takeLatest(AuthActionTypes.LOGIN_REQUEST, loginSaga);
  yield takeLatest(AuthActionTypes.LOGOUT_REQUEST, logoutSaga);
}
