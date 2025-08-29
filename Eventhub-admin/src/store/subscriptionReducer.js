
// action - state management

import {
    GET_USER_SUBSCRIPTION,
    GET_SUBSCRIPTION_HISTORY
} from "./actions";

// ==============================|| ACCOUNT REDUCER ||============================== //

const initialState = {
    userSubscriptionList: {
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
      subscriptionHistory: {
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

loading:true

};


export const subscriptionReducer =  (state = initialState, action) => {  
  
  const { type, payload } = action;
  switch (type) {
    case GET_USER_SUBSCRIPTION:
      return {
        ...state,
        userSubscriptionList: payload,
        loading: false,
      };
    case GET_SUBSCRIPTION_HISTORY:
        return {
            ...state,
            subscriptionHistory: payload,
            loading: false,
          };
    default:
      return state;
  }
}

export default subscriptionReducer;