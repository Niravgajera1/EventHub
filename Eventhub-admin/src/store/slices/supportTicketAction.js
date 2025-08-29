import axios from "axios";
import { GET_SUPPORT_TICKET,AUTH_FAIL,GET_SUPPORT_TICKET_DETAILS} from "../actions";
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

export const getSupportTicket = (page,limit,status,serach ) => async (dispatch) => {
  

    try {
    
      const res = await axios.get(PROXY + `admin/supportticket/list?page=${page}&limit=${limit}&status=${status}&search=${serach?.trim()}`);
  
      dispatch({
        type: GET_SUPPORT_TICKET,
        payload: res.data.result,
      });
  
      return res.data.result;
    } catch (error) {
      console.log("auth still fail", error);
    
    }
  };

  export const getSupportTicketDetails = (id) => async (dispatch) => {
  
 
    try {
    
      const res = await axios.get(PROXY + `admin/supportticket/get-details/${id}`);
  
      dispatch({
        type: GET_SUPPORT_TICKET_DETAILS,
        payload: res.data.result,
      });
  
      return res.data.result;
    } catch (error) {
      console.log("auth still fail", error);
    
    }
  };

  export const sendMessage = (id, data) => async (dispatch) => {
    const res = await axios.post(
      `${PROXY}admin/supportticket/add-message/${id}`,data
    );
    return res;
  };
 
  export const closeTicket = (id) => async (dispatch) => {
    const res = await axios.put(
      `${PROXY}admin/supportticket/close-ticket/${id}`
    );
    return res;
  };