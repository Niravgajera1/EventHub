import axios from "axios";

import { GET_ALL_LANGUAGES } from "../actions";

const URL = process.env.REACT_APP_URL;

// Action Creators
export const getAllLanguages = () => async (dispatch) => {
    try {
        // Make API call to fetch languages
        const response = await axios.get(`${URL}admin/language/get_language`);

        // Dispatch action with the fetched languages data
        dispatch({
            type: GET_ALL_LANGUAGES,
            payload: response.data.result,
        });

        return response;
    } catch (error) {
        // Handle error if API call fails
        console.error("Error fetching languages:", error);
    }
};

export const changeLanguageStatusApi = (id, status) => async () => {
    const response = await axios.put(`${URL}admin/language/change_status/${id}`, { status });

    return response;
};

export const addLanguageApi = (data) => async () => {
    const response = await axios.post(`${URL}admin/language/add_language`, data);

    return response;
};

export const updateLanguageApi = (data, id) => async () => {
    const response = await axios.put(`${URL}admin/language/update_language/${id}`, data);

    return response;
};

export const deleteLanguageApi = (id) => async () => {
    const response = await axios.delete(`${URL}admin/language/delete_language/${id}`);

    return response;
};