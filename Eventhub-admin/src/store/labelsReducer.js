import { GET_ALL_LABELS } from "./actions";

// Initial state
const initialState = {
    labels: {},
    uiLoading: true, // Set loading status to true initially
};

// Labels reducer
const labelsReducer = (state = initialState, action) => {
    const { type, payload } = action; // Destructure type and payload from action

    switch (type) {
        case GET_ALL_LABELS:
            return {
                ...state,
                labels: payload,
                uiLoading: false, // Set loading status to false in GET_ALL_LABELS case
            };
        default:
            return state;
    }
};

export default labelsReducer;