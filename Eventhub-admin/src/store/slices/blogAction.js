import axios from "axios";

import { AUTH_FAIL, GET_BLOG, GET_BLOG_DETAILS, REMOVE_BLOG_DETAIL } from "../actions";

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

export const getCMS = (page, limit, search) => async (dispatch) => {
  try {

    const res = await axios.get(PROXY + `admin/cms/list?page=${page}&limit=${limit}&search=${search}`);

    dispatch({
      type: GET_BLOG,
      payload: res.data.result,
    });

    return res.data.result;
  } catch (error) {
    console.log("auth still fail", error);
  }
};


export const getCmsDetails = (id) => async (dispatch) => {
  try {

    const res = await axios.get(PROXY + `admin/cms/details/${id}`);
    dispatch({
      type: GET_BLOG_DETAILS,
      payload: res.data.result,
    });

    return res.data.result;
  } catch (error) {
    console.log("auth still fail", error);

  }
};
// Remove CMS Details
export const removeCmsDetails = () => (dispatch) => {
  dispatch({
    type: REMOVE_BLOG_DETAIL,
  });
};

export const cmsChangeStatus = (id, data) => async (dispatch) => {
  const res = await axios.put(
    `${PROXY}admin/cms/change-status/${id}`, data
  );
  return res;
};

export const addCMS = (data) => async (dispatch) => {
  const res = await axios.post(
    `${PROXY}admin/cms/add`, data
  );
  return res;
};

export const updateCMS = (id, data) => async (dispatch) => {
  const res = await axios.put(
    `${PROXY}admin/cms/edit/${id}`, data
  );
  return res;
};
