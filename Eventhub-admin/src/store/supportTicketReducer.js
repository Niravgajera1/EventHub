
import {
    GET_SUPPORT_TICKET,GET_SUPPORT_TICKET_DETAILS
} from "./actions";

// ==============================|| ACCOUNT REDUCER ||============================== //

const initialState = {
    supportTicketList: {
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
   supportTicketDetails:{}, 
loading:true

};


export const supportTicketReducer =  (state = initialState, action) => {  
  
  const { type, payload } = action;
  switch (type) {
    case GET_SUPPORT_TICKET:
      return {
        ...state,
        supportTicketList: payload,
        loading: false,
      };
    case GET_SUPPORT_TICKET_DETAILS:
        return{
            ...state,
            supportTicketDetails:payload,
            
        }
    
    default:
      return state;
  }
}

export default supportTicketReducer;