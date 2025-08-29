import PropTypes from 'prop-types';
import React, { useEffect } from "react"
// material-ui
import {
    Box,
    Button,
    Drawer,
    Grid,
    Typography,
    CircularProgress,
    TextField, Autocomplete
} from '@mui/material'; 
import SendToMobileIcon from '@mui/icons-material/SendToMobile';


// third-party imports
import * as yup from 'yup';
import { useFormik } from 'formik';
import { connect } from "react-redux";

// project import
import AnimateButton from 'ui-component/extended/AnimateButton';
import { openSnackbar } from 'store/slices/snackbar';
import { useDispatch } from 'store';
import { getUserDropdown } from "store/slices/userAction"
import { addNotification, getNotification } from "store/slices/notificationAction"



const validationSchema = yup.object({
    title: yup.string().trim()
        .required('Title is required')
        .min(3, 'Minimum 3 characters are required')
        .max(256, 'Maximum 32 characters are allowed')
        .matches(/(?=.*[a-zA-Z])/, 'At least one alphabetic character is required'),

    description: yup.string().trim().required('Description is required').max(1024, "Maximum 400 characters are allowed").min(3, "Minimum 3 characters are required")
    .matches(/(?=.*[a-zA-Z])/, 'At least one alphabetic character is required'),
    users: yup.array().min(1, 'Please select at least one user').required('User is required'),
});



// ==============================|| KANBAN BACKLOGS - ADD STORY ||============================== //

const AddNotification = ({ open, handleDrawerOpen, getUserDropdown, addNotification, getNotification }) => {
    const dispatch = useDispatch();
    const [inputValue, setInputValue] = React.useState("");
    const [userDropdown, setUserDropdown] = React.useState([])
    const [selectedUsers, setSelectedUsers] = React.useState([]);
    const [disableUpdateLoader, setDisableUpdateLoader] = React.useState(false);
    const [openField, setOpenField] = React.useState(false);
    const [isAllSelected, setIsAllSelected] = React.useState(false);
    const [note, setNote] = React.useState("");

    useEffect(() => {
        getUserDropdown().then(async (res) => {

            let result = res?.map((s) => {
                return {
                    label: s.name ,
                    id: s._id
                }
            })
            result.unshift({ label: "All Users", id: "all" })
            setUserDropdown(result)
        }).catch((err) => {
            dispatch(
                openSnackbar({
                    open: true,
                    message: err?.response?.data?.message,
                    variant: "alert",
                    alert: {
                        color: "error",
                    },
                    transition: "Fade",
                    anchorOrigin: { vertical: "top", horizontal: "right" },
                })
            );
        })
    }, [])

    const handleChange = (event, newValue) => {
        console.log(newValue)
        if (newValue.some((user) => user.id === 'all')) {
            // Select all users if "All" is selected userDropdown.filter((user) => user.id !== 'all')
            setSelectedUsers([{ label: 'All Users', id: 'all' }]); // Remove the "All" option itself
            setNote("All Users selected")
            setIsAllSelected(true)
        } else {
            // Otherwise, just update with the selected users
            setSelectedUsers(newValue);
            setIsAllSelected(false)
            setNote("")
        }
    };




    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {

            title: '',
            users: '',
            description: '',

        },
        validationSchema,
        onSubmit: (values) => {

            const ids = isAllSelected ? userDropdown.filter((user) => user.id !== 'all').map(item => item.id) : selectedUsers.map(item => item.id);

            setDisableUpdateLoader(true)
            let newObj = {
                text: values.title,
                description: values.description,
                is_all: isAllSelected,
                user_id: ids
            }




            addNotification(newObj)
                .then((res) => {
                    setDisableUpdateLoader(false)
                    handleDrawerOpen()
                    getNotification(1, 20, '')
                    dispatch(
                        openSnackbar({
                            open: true,
                            message: res.data.message,
                            variant: "alert",
                            alert: {
                                color: "success",
                            },
                            transition: "Fade",
                            anchorOrigin: { vertical: "top", horizontal: "right" },
                        })
                    );

                })
                .catch((err) => {
                    setDisableUpdateLoader(false)
                    dispatch(
                        openSnackbar({
                            open: true,
                            message: err.response.data.message,
                            variant: "alert",
                            alert: {
                                color: "error",
                            },
                            transition: "Fade",
                            anchorOrigin: { vertical: "top", horizontal: "right" },
                        })
                    );
                });

        }
    });



    return (
        <Drawer
            sx={{
                ml: open ? 3 : 0,
                flexShrink: 0,
                zIndex: 1200,
                overflowX: 'hidden',
                width: { xs: 320, md: 450 },
                '& .MuiDrawer-paper': {
                    height: '100vh',
                    width: { xs: 320, md: 450 },
                    position: 'fixed',
                    border: 'none',
                    borderRadius: '0px'
                }
            }}
            variant="temporary"
            anchor="right"
            open={open}
            ModalProps={{ keepMounted: true }}
            onClose={handleDrawerOpen}
        >
            {open && (
                <Box sx={{ p: 3 }}>
                    <form onSubmit={formik.handleSubmit} noValidate>

                        <Grid container spacing={3}>
                            <Grid item xs={12}>
                                <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>{"Send"} Notification</Typography>
                            </Grid>

                            <Grid item xs={12}>
                                <Grid container alignItems="center" spacing={2}>
                                    <Grid item xs={12} sm={3.5}>
                                        <Typography variant="subtitle1" sx={{ fontSize: "13px" }}>Title<span style={{ color: "red" }}>*</span>  {""}:</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={8.5}>
                                        <TextField
                                            fullWidth
                                            id="acceptance"
                                            name="title"
                                            size="small"
                                            type='string'
                                            placeholder='Please enter title'
                                            value={formik.values.title}
                                            onChange={formik.handleChange}
                                            error={formik.touched.title && Boolean(formik.errors.title)}
                                            helperText={formik.touched.title && formik.errors.title}
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>

                            <Grid item xs={12}>
                                <Grid container alignItems="center" spacing={2}>
                                    <Grid item xs={12} sm={3.5}>
                                        <Typography variant="subtitle1" sx={{ fontSize: "13px" }}>Description<span style={{ color: "red" }}>*</span>  :</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={8.5}>
                                        <TextField
                                            fullWidth
                                            id="description"
                                            name="description"
                                            placeholder='Please enter description'
                                            multiline
                                            rows={5}
                                            value={formik.values.description}
                                            onChange={formik.handleChange}
                                            error={formik.touched.description && Boolean(formik.errors.description)}
                                            helperText={formik.touched.description && formik.errors.description}
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>

                            <Grid item xs={12}>
                                <Grid container alignItems="center" spacing={2}>
                                    <Grid item xs={12} sm={3.5}>
                                        <Typography variant="subtitle1" sx={{ fontSize: "13px" }}>Select Users<span style={{ color: "red" }}>*</span>  :</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={8.5}>
                                        <Autocomplete
                                            name="users"
                                            multiple
                                            inputValue={inputValue}
                                            options={userDropdown}
                                            getOptionLabel={(option) => option.label}
                                            value={selectedUsers}
                                            onChange={(event, newValue) => {
                                                formik.setFieldValue('users', newValue);  // Update Formik field
                                                handleChange(event, newValue);      // Handle "All" selection
                                            }}
                                            onInputChange={(event, newInputValue) => {
                                                setInputValue(newInputValue); // Control input field visibility
                                            }}
                                            open={isAllSelected ? false : openField} // Controlled open state
                                            onOpen={() => setOpenField(true)} // Set open state to true when dropdown opens
                                            onClose={() => setOpenField(false)}
                                            getOptionSelected={(option, value) => option.id === value.id} // Ensures unique selection by ID
                                            renderInput={(params) => <TextField {...params} label="Please select users" error={formik.touched.users && Boolean(formik.errors.users)}
                                                helperText={formik.touched.users && formik.errors.users} />}

                                            disableClearable={selectedUsers.length > 0}
                                            slotProps={{
                                                paper: {
                                                    sx: {
                                                        '& .MuiAutocomplete-listbox': {
                                                            maxHeight: "300px",
                                                            overflowX: "auto"
                                                        },
                                                    },
                                                },
                                            }}
                                        />
                                        <Typography sx={{ paddingTop: "5px", fontSize: "13px", color: "#9e9e9e", fontWeight: 500 }}>{note}</Typography>
                                    </Grid>
                                </Grid>
                            </Grid>



                            <Grid item xs={12}>
                                <AnimateButton>
                                    <Button startIcon={<SendToMobileIcon />} fullWidth variant="contained" color='secondary' type="submit" disabled={disableUpdateLoader} sx={{

                                        zIndex: 1,
                                        fontSize: "14px",

                                    }}>
                                        {disableUpdateLoader ? (<CircularProgress sx={{ color: "#fff" }} variant="indeterminate" size={26} />) : "Send"}
                                    </Button>
                                </AnimateButton>
                            </Grid>
                        </Grid>

                    </form>
                </Box>
            )}
        </Drawer>
    );
};

AddNotification.propTypes = {
    open: PropTypes.bool,
    handleDrawerOpen: PropTypes.func
};

export default connect(null, { getUserDropdown, addNotification, getNotification })(AddNotification);
