// action - state management
import setAuthToken from "Helpers/setAuthToken";
import {
  ADMIN_LOADED,
  AUTH_FAIL,
  LOGIN_SUCCESS,
  LOGOUT_SUCCESS,
  LOGIN_2FA,
  GET_LOGIN_SESSION
} from "./actions";

// ==============================|| ACCOUNT REDUCER ||============================== //

const initialState = {
  token: localStorage.getItem("quickmart_admin_token"),
  isAuthenticated: false,
  loading: true,
  admin: {},
  ticketCount: 0,
  loginDetails: []
};

// const accountReducer = (state = initialState, action) => {
export const accountReducer = (state = initialState, action) => {

  const { type, payload } = action;
  switch (type) {
    case LOGIN_2FA:
      return {
        ...state,
        isAuthenticated: false,
        loading: true,
      };
    case LOGIN_SUCCESS:
      localStorage.setItem("quickmart_admin_token", payload.token);
      setAuthToken(payload.token)
      return {
        ...state,
        token: payload?.token,
        isAuthenticated: true,
        loading: false,
      };
    case ADMIN_LOADED:
      return {
        ...state,
        isAuthenticated: true,
        loading: false,
        admin: payload.result,
        ticketCount: payload.ticketCount
      };
    case GET_LOGIN_SESSION:
      return {
        ...state,
        loginDetails: payload
      }
    case LOGOUT_SUCCESS:
      localStorage.removeItem("quickmart_admin_token");
      return {
        ...state,
        token: null,
        isAuthenticated: false,
        loading: true,
      };
    case AUTH_FAIL:
      localStorage.removeItem("quickmart_admin_token");
      return {
        ...state,
        token: null,
        isAuthenticated: false,
        loading: true,
        admin: {},
      };
    default:
      return state;
  }
}

export default accountReducer;
