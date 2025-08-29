// action - state management

import { GET_USER, REMOVE_ALL_USER, GET_USER_DETAILS, REMOVE_USER_DETAIL, GET_USER_DOCUMENTS } from "./actions";

// ==============================|| ACCOUNT REDUCER ||============================== //

const initialState = {
  userList: {},
  loading: true,
  userDocuments: [],
  userDetails: {},
  detail_loading: true,
};


export const userReducer = (state = initialState, action) => {

  const { type, payload } = action;
  switch (type) {
    case GET_USER:
      return {
        ...state,
        userList: payload,
        loading: false,
      };
    case REMOVE_ALL_USER:
      return {
        ...state,
        users: {},
        loading: true, // Set loading status to true in REMOVE_ALL_USER case
      };
    case GET_USER_DETAILS:
      return {
        ...state,
        userDetails: payload,
        detail_loading: false,
      };
    case REMOVE_USER_DETAIL:
      return {
        ...state,
        userDetails: {},
        detail_loading: true, // Set loading status to true in REMOVE_USER_DETAIL case
      };
    case GET_USER_DOCUMENTS:
      return {
        ...state,
        userDocuments: payload,

      }
    default:
      return state;
  }
}

export default userReducer;