
import {

  GET_DASHBOARD_DETAILS, GET_DASHBOARD_USERS
} from "./actions";

// ==============================|| ACCOUNT REDUCER ||============================== //

const initialState = {
  dashboardDetails: {},
  dashboardUsers: {},
  loading: true

};


export const dashboardReducer = (state = initialState, action) => {

  const { type, payload } = action;
  switch (type) {

    case GET_DASHBOARD_DETAILS:
      return {
        ...state,
        dashboardDetails: payload,

      };
    case GET_DASHBOARD_USERS:
      return {
        ...state,
        dashboardUsers: payload

      };

    default:
      return state;
  }
}

export default dashboardReducer;