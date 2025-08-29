

// action - state management

import {
    GET_SETTINGS
} from "./actions";

// ==============================|| ACCOUNT REDUCER ||============================== //

const initialState = {
    
   settingsData:{},
loading:true

};


export const settingsReducer =  (state = initialState, action) => {  
  
  const { type, payload } = action;
  switch (type) {
    case GET_SETTINGS:
      return {
        ...state,
        settingsData: payload,
        loading: false,
      };
   
    default:
      return state;
  }
}

export default settingsReducer;