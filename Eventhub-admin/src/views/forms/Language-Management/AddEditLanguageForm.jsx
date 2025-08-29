import { useState, useEffect } from "react";

// material-ui
import {
    Typography,
    Dialog,
    DialogTitle,
    DialogContent,
    Grid,
    DialogActions,
    Button,
    CircularProgress,
    TextField,
    Select,
    MenuItem,
    Skeleton,
    Drawer,
} from "@mui/material";
import SaveIcon from '@mui/icons-material/Save';

// project imports
import { useDispatch } from "store";
import { openSnackbar } from "store/slices/snackbar";
import { addLanguageApi, updateLanguageApi } from "store/slices/languageAction";
import { FILE_SUPPORTED_FORMATS } from "Helpers/Validation";

// third-party
import { useFormik } from "formik";
import * as Yup from "yup";
import { connect } from "react-redux";
import SaveAsIcon from '@mui/icons-material/SaveAs';

const AddEditLanguageForm = (props) => {

    const DEFAULT_LANGUAGE = process.env.REACT_APP_DEFAULT_LANGUAGE;

    const dispatch = useDispatch();

    const { open, close, confirmClose, editData, addEditStatus, addLanguageApi, updateLanguageApi, handleDrawerClose } = props; // addEditStatus = "True - edit" | "False - add"

    const [loading, setLoading] = useState(false);

    const [uiLoading, setUiLoading] = useState(true);

    useEffect(() => {
        if (addEditStatus === true) {
            // console.log("🚀 ~ AddEditMedicineForm ~ editData:", editData);
            setLoading(true);
            formik.setValues({
                language_name: editData.language_name,
                language_code: editData.language_code,
                align: editData.align,
                defaultLanguage: editData.default,
                image: editData.image,
            });
            setLoading(false);
            setTimeout(() => {
                setUiLoading(false);
            }, 500);
        } else {
            setUiLoading(false);
        }
    }, []);

    const formik = useFormik({
        initialValues: {
            language_name: "",
            language_code: "",
            align: "",
            defaultLanguage: 0,
            image: "",
        },
        validationSchema: Yup.object({
            language_name: Yup.string().trim().required("Language name is required").matches(/^[aA-zZ\s]+$/, "Only alphabets are allowed").min(3, "Minimum 3 characters are allowed").max(52, "Language name should not be more than 52 characters"),
            language_code: Yup.string().trim().required("Language code is required").matches(/^[aA-zZ\s]+$/, "Only alphabets are allowed").min(2, "Minimum 2 characters are allowed").max(2, "Maximum 2 characters are allowed"),
            align: Yup.string().required("Align field is required"),
            image: addEditStatus === true ?
                Yup.mixed()
                    .test(
                        "FILE_SIZE",
                        "Please select less then 10 mb image",
                        value => {
                            if (!value || typeof value !== 'object') {
                                return true
                            } else {
                                return (value && value.size <= 1024 * 1024 * 10)
                            }
                        }
                    )
                    .test(
                        "FILE_FORMAT",
                        "Please select valid format",
                        value => {
                            if (!value || typeof value !== 'object') {
                                return true
                            } else {
                                return (value && FILE_SUPPORTED_FORMATS.includes(value?.type))
                            }
                        }
                    )
                    .test(
                        "EMPTY_FILE",
                        "Please select a image",
                        value => {
                            if ((!value || value === null || value === undefined || typeof value !== 'object') && (!editData.image)) {
                                return false
                            } else {
                                return true
                            }
                        }
                    )
                : Yup.mixed()
                    .required("Image is required")
                    .test(
                        "FILE_SIZE",
                        "Please select less then 10 mb image",
                        (value) => !value || (value && value.size <= 1024 * 1024 * 10)
                    )
                    .test(
                        "FILE_FORMAT",
                        "Please select valid format",
                        (value) => value && FILE_SUPPORTED_FORMATS.includes(value.type)
                    ),
        }),
        enableReinitialize: true,
        onSubmit: async (values, { resetForm }) => {
            console.log("🚀 ~ AddEditLanguagForm ~ values:", values);

            setLoading(true);

            let formData = new FormData();
            formData.append("language_name", values.language_name.trim());
            formData.append("language_code", values.language_code.trim().toLowerCase());
            formData.append("align", values.align);
            formData.append("default", values.defaultLanguage);

            if (addEditStatus === true) {
                if (values.image && typeof values.image === 'object') {
                    formData.append("image", values.image);
                }
                // console.log("🚀 ~ AddEditLanguagForm ~ editData._id:", editData._id);
                updateLanguageApi(formData, editData._id).then((response) => {
                    // console.log("Edit language ~ res:", response);
                    setLoading(false);
                    resetForm();
                    dispatch(
                        openSnackbar({
                            open: true,
                            message: response.data.message,
                            variant: "alert",
                            alert: {
                                color: "success",
                            },
                            transition: "Fade",
                            anchorOrigin: { vertical: "top", horizontal: "right" },
                        })
                    );
                    confirmClose();
                }).catch((err) => {
                    console.log("Edit language ~ err:", err);
                    setLoading(false);
                    dispatch(
                        openSnackbar({
                            open: true,
                            message: err.response.data.message,
                            variant: "alert",
                            alert: {
                                color: "success",
                            },
                            transition: "Fade",
                            anchorOrigin: { vertical: "top", horizontal: "right" },
                        })
                    );
                });
            } else {
                formData.append('image', values.image);

                addLanguageApi(formData).then((response) => {
                    // console.log("Add language ~ res:", response);
                    setLoading(false);
                    resetForm();
                    dispatch(
                        openSnackbar({
                            open: true,
                            message: response.data.message,
                            variant: "alert",
                            alert: {
                                color: "success",
                            },
                            transition: "Fade",
                            anchorOrigin: { vertical: "top", horizontal: "right" },
                        })
                    );
                    confirmClose();
                }).catch((err) => {
                    console.log("Add language ~ err:", err);
                    setLoading(false);
                    dispatch(
                        openSnackbar({
                            open: true,
                            message: err.response.data.message,
                            variant: "alert",
                            alert: {
                                color: "success",
                            },
                            transition: "Fade",
                            anchorOrigin: { vertical: "top", horizontal: "right" },
                        })
                    );
                });
            }
        },
    });


    return (
        <>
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
                onClose={handleDrawerClose}
            >



                <DialogTitle id="dialog-title" align="left" sx={{ p: "8px", fontSize: "14px", fontWeight: 500 }}>{addEditStatus === true ? "Edit" : "Add"} Language</DialogTitle>

                {uiLoading ? (
                    <>
                        <DialogContent dividers>
                            <Grid container spacing={2}>
                                <Grid item sm={12} >
                                    <Skeleton animation="wave" height={60} />
                                </Grid>
                                <Grid item sm={12}  >
                                    <Skeleton animation="wave" height={60} />
                                </Grid>
                                <Grid item sm={12} >
                                    <Skeleton animation="wave" height={60} />
                                </Grid>
                                <Grid item sm={12} >
                                    <Skeleton animation="wave" height={60} />
                                </Grid>
                                <Grid item sm={12} >
                                    <Skeleton animation="wave" height={60} />
                                </Grid>
                            </Grid>
                        </DialogContent>
                        <DialogActions sx={{ pr: 2.5, justifyContent: "center" }}>
                            <Skeleton animation="wave" variant="text" height={40} width={100} />
                        </DialogActions>
                    </>
                ) : (
                    <form onSubmit={formik.handleSubmit} noValidate={true}>
                        <DialogContent dividers>
                            <Grid container spacing={3}>

                                {/* Language name */}
                                <Grid item xs={12}>
                                    <Grid container alignItems="center" spacing={1}>
                                        <Grid item xs={12} sm={4.5}>
                                            <Typography variant="h5" gutterBottom>
                                                Language Name<span style={{ color: "red" }}>*</span> :
                                            </Typography>
                                        </Grid>
                                        <Grid item xs={12} sm={7.5}>
                                            <TextField
                                                fullWidth
                                                id="language_name"
                                                name="language_name"
                                                type="text"
                                                size="small"
                                                placeholder="Language Name"
                                                value={formik.values.language_name}
                                                onChange={formik.handleChange}
                                                error={formik.touched.language_name && Boolean(formik.errors.language_name)}
                                                helperText={formik.touched.language_name && formik.errors.language_name}
                                                sx={{ "& .MuiFormHelperText-root": { marginLeft: "0px" } }}
                                            />
                                        </Grid>

                                    </Grid>


                                </Grid>

                                {/* Language code */}

                                <Grid item xs={12}>
                                    <Grid container alignItems="center" spacing={1}>
                                        <Grid item xs={12} sm={4.5}>
                                            <Typography variant="h5" gutterBottom>
                                                Language Code<span style={{ color: "red" }}>*</span> :
                                            </Typography>
                                        </Grid>
                                        <Grid item xs={12} sm={7.5}>
                                            <TextField
                                                fullWidth
                                                id="language_code"
                                                name="language_code"
                                                type="text"
                                                size="small"
                                                placeholder="Language Code"
                                                disabled={editData.language_code === DEFAULT_LANGUAGE ? true : false}
                                                value={formik.values.language_code}
                                                onChange={formik.handleChange}
                                                error={formik.touched.language_code && Boolean(formik.errors.language_code)}
                                                helperText={formik.touched.language_code && formik.errors.language_code}
                                                sx={{ "& .MuiFormHelperText-root": { marginLeft: "0px" } }}
                                            />
                                        </Grid>
                                    </Grid>


                                </Grid>

                                {/* Default Language */}
                                <Grid item xs={12} >
                                    <Grid container alignItems="center" spacing={1}>
                                        <Grid item xs={12} sm={4.5}>
                                            <Typography variant="h5" gutterBottom>
                                                Default Language<span style={{ color: "red" }}>*</span> :
                                            </Typography>
                                        </Grid>
                                        <Grid item xs={12} sm={7.5}>
                                            <Select
                                                fullWidth
                                                label="select"
                                                name="defaultLanguage"
                                                variant="outlined"
                                                size="small"
                                                value={formik.values.defaultLanguage}
                                                onChange={formik.handleChange}
                                                // error={formik.touched.align && Boolean(formik.errors.align)}
                                                sx={{
                                                    "& legend": { display: "none" },
                                                    "& fieldset": { top: 0 },
                                                }}
                                            >
                                                <MenuItem value={1}>{" "}Yes</MenuItem>
                                                <MenuItem value={0}>No</MenuItem>
                                            </Select>
                                        </Grid>
                                    </Grid>
                                </Grid>

                                {/* Align */}
                                <Grid item xs={12} >
                                    <Grid container alignItems="center" spacing={1}>
                                        <Grid item xs={12} sm={4.5}>
                                            <Typography variant="h5" gutterBottom>
                                                Alignment<span style={{ color: "red" }}>*</span> :
                                            </Typography>
                                        </Grid>
                                        <Grid item xs={12} sm={7.5}>
                                            <Select
                                                fullWidth
                                                name="align"
                                                variant="outlined"
                                                defaultValue="select type"
                                                size="small"
                                                value={formik.values.align}
                                                onChange={formik.handleChange}
                                                error={formik.touched.align && Boolean(formik.errors.align)}
                                                sx={{
                                                    "& legend": { display: "none" },
                                                    "& fieldset": { top: 0 },
                                                }}
                                            >
                                                <MenuItem value={"left"}>Left</MenuItem>
                                                <MenuItem value={"right"}>Right</MenuItem>
                                            </Select>
                                            {formik.errors.align && formik.touched.align && (
                                                <Typography variant="caption" color="error">
                                                    {formik.errors.align}
                                                </Typography>
                                            )}
                                        </Grid>
                                    </Grid>


                                </Grid>

                                {/* Country Image */}
                                <Grid item xs={12}>
                                    <Grid container alignItems="center" spacing={1}>
                                        <Grid item xs={12} sm={4.5}>
                                            <Typography variant="h5" gutterBottom>
                                                Country Image<span style={{ color: "red" }}>*</span> :
                                            </Typography>
                                        </Grid>
                                        <Grid item xs={12} sm={7.5}>
                                            <TextField
                                                fullWidth
                                                id="image"
                                                name="image"
                                                type="file"
                                                size="small"
                                                inputProps={{ accept: "image/*" }}
                                                onChange={(event) => formik.setFieldValue("image", event.target.files[0])}
                                                error={formik.touched.image && Boolean(formik.errors.image)}
                                                helperText={formik.touched.image && formik.errors.image}
                                                sx={{ "& .MuiFormHelperText-root": { marginLeft: "0px" } }}
                                            />
                                            <Typography variant="caption" component="p" sx={{ mt: 0.5 }}>
                                                (Note: Only jpg, jpeg, png & svg image type allowed)
                                            </Typography>

                                            {/* Image Review */}
                                            {formik.values.image && typeof formik.values.image === 'object' ? (
                                                <img
                                                    src={URL.createObjectURL(formik.values.image)}
                                                    alt="img"
                                                    style={{ width: "70%", height: "auto", marginTop: "10px" }}
                                                />
                                            ) : editData.image && editData.image !== "" && typeof editData.image === 'string' ? (
                                                <img
                                                    src={editData.image}
                                                    alt="img"
                                                    style={{ width: "70%", height: "auto", marginTop: "10px" }}
                                                />
                                            ) : null}
                                        </Grid>
                                    </Grid>


                                </Grid>

                            </Grid>
                        </DialogContent>
                        <Grid item xs={12} paddingX={3} marginBottom={3}>

                            <Button startIcon={addEditStatus === true ? <SaveAsIcon /> : <SaveIcon />} fullWidth variant="contained" color='secondary' type="submit" disabled={loading === true ? true : false} sx={{
                                zIndex: 1,
                                fontSize: "14px",
                            }}>
                                {loading ? <CircularProgress variant="indeterminate" color="inherit" size={24} /> : addEditStatus === true ? "Update" : "Save"}
                            </Button>
                        </Grid>
                    </form>
                )}

            </Drawer>

        </>
    )
}

export default connect(null, { addLanguageApi, updateLanguageApi })(AddEditLanguageForm);