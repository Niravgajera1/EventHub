import axios from "axios";
import { GET_USER, AUTH_FAIL, GET_USER_DETAILS, GET_USER_DOCUMENTS, REMOVE_USER_DETAIL } from "../actions";
import { store } from "../index";
import { openSnackbar } from "store/slices/snackbar";

const PROXY = process.env.REACT_APP_URL;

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

export const getUser = (search = "", page, limit,type = "", status = "",signup="") => async (dispatch) => {
  try {

    const res = await axios.get(PROXY + `admin/user/list?search=${search.trim()}&page=${page}&limit=${limit}&status=${status}&type=${type}&document_status=${signup}`);

    dispatch({
      type: GET_USER,
      payload: res.data.result, 
    });

    return res.data.result;
  } catch (error) {
    console.log("auth still fail", error);

  }
};

export const getUserDetails = (id) => async (dispatch) => {
  try {

    const res = await axios.get(PROXY + `admin/user/get-user/${id}`);

    dispatch({
      type: GET_USER_DETAILS,
      payload: res.data.result,
    });

    return res.data.result;
  } catch (error) {
    console.log("auth still fail", error);

  }
};

export const getUserDropdown = () => async () => {
  const res = await axios.get(`${PROXY}admin/user/active-user`);
  return res.data.result;
};

export const userChangeStatus = (id, data) => async () => {
  const res = await axios.put(
    `${PROXY}admin/user/update-status/${id}`, data
  );
  return res;
};

export const changeUserPassword = (id, data) => async () => {
  const res = await axios.put(
    `${PROXY}admin/user/change-password/${id}`, data
  );
  return res;
};
export const getUserDocument = (id) => async (dispatch) => {
  try {
  
    const res = await axios.get(PROXY + `admin/user/document_list/${id}`);
    dispatch({
      type: GET_USER_DOCUMENTS,
      payload: res.data.result,
    });

    return res.data.result;
  } catch (error) {
    console.log("auth still fail", error);
  
  }
};

// Remove User Viewed Details
export const removeUserDetails = () => (dispatch) => {
  dispatch({
    type: REMOVE_USER_DETAIL,
  });
};
export const approveUserDocument = (id, data) => async (dispatch) => {
  const res = await axios.put(
    `${PROXY}admin/user/document_approve_reject/${id}`,data
  );
  return res;
};