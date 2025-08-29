import axios from "axios";
import { GET_SETTINGS,AUTH_FAIL} from "../actions";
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

export const getSettings = () => async (dispatch) => {
  
 
    try {
    
      const res = await axios.get(PROXY + `admin/setting/get`);
  
      dispatch({
        type: GET_SETTINGS,
        payload: res.data.result,
      });

      return res.data.result;   
    } catch (error) {
      console.log("auth still fail", error);
    
    }
  };

  export const updateSettings=(data) => async (dispatch) => {
    const res = await axios.post(
      `${PROXY}admin/setting/add`,data
    );
    return res;
  };

