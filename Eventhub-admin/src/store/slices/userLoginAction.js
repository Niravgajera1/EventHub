import axios from "axios";

import { LOGIN_SUCCESS, LOGOUT_SUCCESS, AUTH_FAIL, ADMIN_LOADED, LOGIN_2FA, GET_LOGIN_SESSION } from "../actions";
import { setAlert } from "./alertAction";
import { store } from "../index";
import { openSnackbar } from "store/slices/snackbar";
import setAuthToken from "../../Helpers/setAuthToken";

const config = {
  headers: {
    "Content-Type": "application/json",
  },
};

const PROXY = process.env.REACT_APP_URL;

// Error handling for axios requests in case of 401 status code (Unauthorized)
axios.interceptors.response.use(
  (response) => response,
  (error) => {

    if (error?.response?.status === 401 || error?.response?.status === 403) {
      store.dispatch({
        type: AUTH_FAIL,
      });
      store.dispatch(
        openSnackbar({
          open: true,
          message: error?.response?.data?.message ? error?.response?.data?.message : "Authentication failed. Please try again.",
          variant: 'alert',
          alert: {
            color: "error",
          },
          transition: 'Fade',
          anchorOrigin: { vertical: 'top', horizontal: 'right' },
          severity: "info",
        })
      )
    }
    return Promise.reject(error);
  }
);

export const login = (userObj) => async (dispatch) => {
  try {
    const body = JSON.stringify(userObj);

    const res = await axios.post(PROXY + "admin/login", body, config);
    // console.log("res of login action : ", res);

    if (res && res?.data && res?.status === 200) {
      dispatch({
        type: LOGIN_SUCCESS,
        payload: res.data,
      });
      // console.log("else part ## ");
      dispatch(loadUser());
    }
    return res
  } catch (error) {
    if (error.response) {

      if (error.response?.status === 307) {
        dispatch({
          type: LOGIN_2FA,
        });
      } else {
        dispatch(
          openSnackbar({
            open: true,
            message: error?.response?.data?.message,
            variant: "alert",
            alert: {
              color: "error",
            },
            transition: "Fade",
            anchorOrigin: { vertical: "top", horizontal: "right" },
          })
        );
        dispatch(setAlert(error.response.data.message, "danger"));
        return error;
      }
    } else {
      dispatch(setAlert("Error occurred, Please try again later", "danger"));
    }
    return error;
  }
};

// Load User / AUTH API
export const loadUser = (data) => async (dispatch) => {

  if (localStorage.quickmart_admin_token) {
    setAuthToken(localStorage.quickmart_admin_token);
  }
  try {
    const body = JSON.stringify(data);
    const res = await axios.get(PROXY + "admin/profile", body, config);

    dispatch({
      type: ADMIN_LOADED,
      payload: res.data,
    });

    return res.data.result;
  } catch (error) {
    console.log("auth still fail", error);
    dispatch({
      type: AUTH_FAIL,
    });
  }
};

export const getLoginSession = () => async (dispatch) => {
  try {

    const res = await axios.get(PROXY + `admin/list-session `);

    dispatch({
      type: GET_LOGIN_SESSION,
      payload: res.data.result,
    });

    return res.data.result;
  } catch (error) {
    console.log("auth still fail", error);

  }
};

export const deleteSession = (id) => async () => {
  const res = axios.delete(PROXY + `admin/destroy-token/${id}`);
  return res
};

export const logout = () => async (dispatch) => {
  const res = axios.post(PROXY + `admin/logout`);
  setAuthToken(null);

  dispatch({
    type: LOGOUT_SUCCESS,
  });
  return res
};

export const changeUserPassword = (data) => async (dispatch) => {
  const body = JSON.stringify(data);
  const res = await axios.put(`${PROXY}admin/change-password`, body, config);

  if (res?.data?.token) {
    setAuthToken(res?.data?.token);
    localStorage.setItem("quickmart_admin_token", res?.data?.token);
  }

  return res;
};

export const updateUserProfileData = (formData) => async (dispatch) => {
  const res = await axios.put(`${PROXY}admin/edit`, formData);
  return res;
};

export const updateProfile = (id, formData) => async (dispatch) => {
  return await axios.put(PROXY + "admin/update-profile", formData);
};

export const SendCodeMailToAdmin = (data) => async () => {
  // console.log("SendCodeMailToAdmin ~ data:", data) 
  return await axios.post(`${PROXY}admin/send-email`, data);
};

export const VerifyLoginOtp = (data) => async (dispatch) => {
  const res = await axios.post(`${PROXY}admin/verify-otp`, data);
  // console.log("VerifyLoginOtp :", res);

  if (res && res?.data && res?.data?.token) {
    // console.log("VerifyLoginOtp res ^^");

    dispatch({
      type: LOGIN_SUCCESS,
      payload: res?.data,
    });
    dispatch(loadUser());
    dispatch(
      openSnackbar({
        open: true,
        message: "Login successfully",
        variant: "alert",
        alert: {
          color: "success",
        },
        transition: "Fade",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      })
    );
  }

  return res;
};

export const Update2faStatus = (data) => async () => {
  return await axios.put(`${PROXY}admin/update`, data);
};
