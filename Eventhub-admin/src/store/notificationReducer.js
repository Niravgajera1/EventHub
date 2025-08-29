// action - state management

import {
    GET_NOTIFICATION_LIST,
    GET_NOTIFICATION_DETAILS
} from "./actions";

// ==============================|| ACCOUNT REDUCER ||============================== //

const initialState = {
    notificationList: {
        docs: [],
        totalDocs: 0,
        limit: 10,
        page: 1,
        totalPages: 0,
        pagingCounter: 0,
        hasPrevPage: false,
        hasNextPage: false,
        prevPage: null,
        nextPage: null,
      },
      notificationDetails:{}, 
loading:true

};


export const notificationReducer =  (state = initialState, action) => {  
  
  const { type, payload } = action;
  switch (type) {
    case GET_NOTIFICATION_LIST:
      return {
        ...state,
        notificationList: payload,
        loading: false,
      };
    case GET_NOTIFICATION_DETAILS:
        return{
            ...state,
            notificationDetails:payload,
            
        }
    
    default:
      return state;
  }
}

export default notificationReducer;