import { GET_ALL_CATEGORY, GET_ALL_CATEGORY_DROPDOWN } from "./actions";

const initialState = {
    all_category: {},
    category_dropdown_data: {},
    uiLoading: true, // Set loading status to true initially
};

const categoryReducer = (state = initialState, action) => {
    const { type, payload } = action;
    switch (type) {
        case GET_ALL_CATEGORY:
            return {
                ...state,
                all_category: payload,
                uiLoading: false,
            };
        case GET_ALL_CATEGORY_DROPDOWN:
            return {
                ...state,
                category_dropdown_data: payload,
            };
        default:
            return state;
    }
};

export default categoryReducer;
