import axios from "axios";
import { GET_DASHBOARD_DETAILS, AUTH_FAIL, GET_DASHBOARD_USERS } from "../actions";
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

export const getDashboardDetails = (start_date, end_date) => async (dispatch) => {
  try {
    const res = await axios.get(PROXY + `admin/dashboard/get_dashboard?startDate=${start_date}&endDate=${end_date}`);

    dispatch({
      type: GET_DASHBOARD_DETAILS,
      payload: res.data,
    });

    return res.data;
  } catch (error) {
    console.log("auth still fail", error);

  }
};
export const getDashboardUsers = () => async (dispatch) => {
  try {
    const res = await axios.get(PROXY + `admin/dashboard/pending_verification`);
    dispatch({
      type: GET_DASHBOARD_USERS,
      payload: res.data.result,
    });

    return res.data.result;
  } catch (error) {
    console.log("auth still fail", error);

  }
};








