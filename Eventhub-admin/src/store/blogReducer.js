// action - state management

import { GET_BLOG, GET_BLOG_DETAILS, REMOVE_BLOG_DETAIL } from "./actions";

// ==============================|| ACCOUNT REDUCER ||============================== //

const initialState = {
  all_blogs: {},
  loading: true,
  blogDetails: {},
  detail_loading: true, // Set detail loading status to true initially
};


export const cmsReducer = (state = initialState, action) => {

  const { type, payload } = action;
  switch (type) {
    case GET_BLOG:
      return {
        ...state,
        all_blogs: payload,
        loading: false,
      };
    case GET_BLOG_DETAILS:
      return {
        ...state,
        blogDetails: payload,
        detail_loading: false,
      }
    case REMOVE_BLOG_DETAIL:
      return {
        ...state,
        blogDetails: {},
        detail_loading: true,
      }
    default:
      return state;
  }
}

export default cmsReducer;