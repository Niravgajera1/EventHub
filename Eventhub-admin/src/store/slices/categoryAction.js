import axios from "axios";

import { AUTH_FAIL, GET_ALL_CATEGORY, GET_ALL_CATEGORY_DROPDOWN } from "../actions";
import { store } from "../index";
import { openSnackbar } from "store/slices/snackbar";

const URL = process.env.REACT_APP_URL;

axios.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error?.response?.status === 401 || error?.response?.status === 403) {
            store.dispatch({
                type: AUTH_FAIL,
            });
            store.dispatch(
                openSnackbar({
                    open: true,
                    message: error?.response?.data?.message ? error?.response?.data?.message : "Authentication failed. Please try again.",
                    variant: 'alert',
                    alert: {
                        color: "error",
                    },
                    transition: 'Fade',
                    anchorOrigin: { vertical: 'top', horizontal: 'right' },
                    severity: "info",
                })
            )
        }
        return Promise.reject(error);
    }
);

// Get all Category
export const getAllCategory = (search, lang) => async (dispatch) => {
    try {
        const response = await axios.get(
            `${URL}admin/category/list?search=${search}`
        );

        dispatch({
            type: GET_ALL_CATEGORY,
            payload: response.data.result,
        });

        return response;
    } catch (error) {
        console.error("Error fetching Category:", error);
    }
};

// Change Category Status
export const changeCategoryStatus = (id, status) => async () => {
    const response = await axios.put(`${URL}admin/category/change_status/${id}`, { status });

    return response;
};

// Add Category
export const addCategory = (data) => async () => {
    const response = await axios.post(`${URL}admin/category/add`, data);

    return response;
};

// Update Category
export const updateCategory = (id, data) => async () => {
    const response = await axios.put(`${URL}admin/category/edit/${id}`, data);
    return response;
};

// get  Category Detail
export const getCategoryDetails = (id, data) => async () => {
    const response = await axios.get(`${URL}admin/category/get-details/${id}`);
    return response;
};

// get DropDown Data

export const getCategoryDropdownData = () => async (dispatch) => {
    try {
        const response = await axios.get(`${URL}admin/category/dropdown`);
        // console.log("response^^^^",response);
        dispatch({
            type: GET_ALL_CATEGORY_DROPDOWN,
            payload: response.data.result,
        });

        return response;
    } catch (error) {
        console.error("Error fetching Category:", error);
    }
};
