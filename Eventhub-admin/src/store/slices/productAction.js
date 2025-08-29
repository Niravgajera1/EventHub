import axios from "axios";
import {
  AUTH_FAIL,
  GET_ALL_PRODUCT,
  GET_PRODUCT_VIEW,
  REMOVE_PRODUCT,
} from "store/actions";
import { store } from "../index";
import { openSnackbar } from "./snackbar";

const URL = process.env.REACT_APP_URL;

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

// Get all Product

export const getAllProduct = (page, limit, search, Status="", category="",userID="") => async (dispatch) => {
  try {
    const response = await axios.get(
      `${URL}admin/product/list?page=${page}&limit=${limit}&search=${search?.trim()}&status=${Status}&category=${category}&user_id=${userID}`
    );

    dispatch({
      type: GET_ALL_PRODUCT,
      payload: response.data.result,
    });

    return response;
  } catch (error) {
    console.error("Error fetching Attribute:", error);
  }
};

// Get product view/detail

export const getProductView = (id) => async (dispatch) => {
  try {
    const response = await axios.get(`${URL}admin/product/detail/${id}`);
    dispatch({
      type: GET_PRODUCT_VIEW,
      payload: response.data.result,
    });
    return response;
  } catch (error) {
    console.error("Error fetching Attribute:", error);
  }
};

// Remove Product Detail

export const removeProductDetail = () => (dispatch) => {
  dispatch({
    type: REMOVE_PRODUCT,
  });
};


// Change Product Status
export const changeProductStatus = (id, status) => async () => {
  const response = await axios.put(`${URL}admin/product/change_status/${id}`, {
    status,
  });
  return response;
};
