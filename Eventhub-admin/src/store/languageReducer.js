import { GET_ALL_LANGUAGES } from "./actions";

// Initial state
const initialState = {
    languages: {},
    uiLoading: true, // Set loading status to true initially
};

// Language reducer
const languageReducer = (state = initialState, action) => {
    const { type, payload } = action; // Destructure type and payload from action

    switch (type) {
        case GET_ALL_LANGUAGES:
            return {
                ...state,
                languages: payload,
                uiLoading: false, // Set loading status to false in GET_ALL_LANGUAGES case
            };
        default:
            return state;
    }
};

export default languageReducer;