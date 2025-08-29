import axios from "axios";

import { GET_ALL_LABELS } from "../actions";

const URL = process.env.REACT_APP_URL;

// Action Creators
export const getAllLabels = (page, limit, search, type) => async (dispatch) => {
    try {
        // Make API call to fetch labels
        const response = await axios.get(`${URL}admin/language/list_label?page=${page}&limit=${limit}&search=${search}&type=${type}`);

        // Dispatch action with the fetched labels data
        dispatch({
            type: GET_ALL_LABELS,
            payload: response.data.result,
        });

        return response;
    } catch (error) {
        // Handle error if API call fails
        console.error("Error fetching labels:", error);
    }
}

export const addLabelApi = (data) => async () => {
    const response = await axios.post(`${URL}admin/language/add_label`, data);

    return response;
};

export const updateLabelApi = (data) => async () => {
    const response = await axios.put(`${URL}admin/language/update_label`, data);

    return response;
};

export const deleteLabelApi = (id) => async () => {
    const response = await axios.delete(`${URL}admin/language/delete_label/${id}`);

    return response;
};