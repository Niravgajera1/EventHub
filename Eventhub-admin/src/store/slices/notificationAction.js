import axios from "axios";
import { GET_NOTIFICATION_LIST,AUTH_FAIL,GET_NOTIFICATION_DETAILS} from "../actions";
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

export const getNotification = (page,limit,search) => async (dispatch) => {
  
 
    try {
    
      const res = await axios.get(PROXY + `admin/notification/get-list?page=${page}&limit=${limit}&search=${search}`);
  
      dispatch({
        type: GET_NOTIFICATION_LIST,
        payload: res.data.result,
      });
  
      return res.data.result;
    } catch (error) {
      console.log("auth still fail", error);
    
    }
  };


  export const getNotificationDetails = (id) => async (dispatch) => {
  
 
    try {
    
      const res = await axios.get(PROXY + `admin/notification/get/${id}`);

      dispatch({
        type: GET_NOTIFICATION_DETAILS,
        payload: res.data.result,
      });
  
      return res.data.result;
    } catch (error) {
      console.log("auth still fail", error);
    
    }
  };
  



  export const addNotification = (data) => async (dispatch) => {
    const res = await axios.post(
      `${PROXY}admin/notification/add`,data
    );
    return res;
  };


