import axios from "axios";
import { GET_USER_SUBSCRIPTION,AUTH_FAIL,GET_SUBSCRIPTION_HISTORY} from "../actions";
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

export const getUserSubscription = (id,page,limit ) => async (dispatch) => {
  

    try {
    
      const res = await axios.get(PROXY + `admin/subscription/list/${id}?page=${page}&limit=${limit}`);
  
      dispatch({
        type: GET_USER_SUBSCRIPTION,
        payload: res.data.result,
      });
  
      return res.data.result;
    } catch (error) {
      console.log("auth still fail", error);
    
    }
  };

  export const getSubscriptionHistory = (page,limit,search,plan_type,status,start_date,end_date ) => async (dispatch) => {
  

    try {
    
      const res = await axios.get(PROXY + `admin/subscription/history?page=${page}&limit=${limit}&search=${search}&plan_type=${plan_type}&status=${status}&start_date=${start_date}&end_date=${end_date}`);
  
      dispatch({
        type: GET_SUBSCRIPTION_HISTORY,
        payload: res.data.result,
      });
  
      return res.data.result;
    } catch (error) {
      console.log("auth still fail", error);
    
    }
  };

  export const activateSubscription = (data) => async (dispatch) => {
    const res = await axios.post(
      `${PROXY}admin/subscription/assign`,data
    );
    return res;
  };

  export const deactivateSubscription = (id) => async (dispatch) => {
    const res = await axios.post(
      `${PROXY}admin/subscription/de_active/${id}`,
    );
    return res;
  };