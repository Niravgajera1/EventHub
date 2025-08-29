import {
  GET_ALL_PRODUCT,
  GET_PRODUCT_VIEW,
  REMOVE_PRODUCT,
} from "./actions";

const initialState = {
  all_products: {},
  product_view: {},
  uiLoading: true,
  product_detail_loading: true,
};

const productReducer = (state = initialState, action) => {
  const { type, payload } = action;
  switch (type) {
    case GET_ALL_PRODUCT:
      return {
        ...state,
        all_products: payload,
        uiLoading: false,
      };

    case GET_PRODUCT_VIEW:
      return {
        ...state,
        product_view: payload,
        product_detail_loading: false,
      };

    case REMOVE_PRODUCT:
      return {
        ...state,
        product_view: {},
        product_detail_loading: true,
      };

    default:
      return state;
  }
};

export default productReducer;
