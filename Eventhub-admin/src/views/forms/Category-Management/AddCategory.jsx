import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Link, useNavigate } from "react-router-dom";

// project-imports
import MainCard from "ui-component/cards/MainCard";
import { useDispatch } from "store";
import { openSnackbar } from "store/slices/snackbar";
import { getAllLanguages } from "store/slices/languageAction";
import { addCategory, getCategoryDropdownData } from "store/slices/categoryAction";
import { extractHierarchy } from "utils/categoryUtils";
import AddCoverImg from "assets/images/addPhoto.svg";


// material-ui imports
import {
    Grid,
    Box,
    Tab,
    Tabs,
    Typography,
    FormControlLabel,
    Radio,
    TextField,
    Button,
    CircularProgress,
    FormLabel,
    RadioGroup,
    FormControl,
    Autocomplete,
    IconButton,
    Divider
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from "@mui/icons-material/Cancel";

// third-party
import { connect } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import ColorPicker from 'react-pick-color';
import { FILE_SUPPORTED_FORMATS } from "Helpers/Validation";

function LanguageTabPanel({ children, value, index, ...other }) {
    return (
        <div role="tabpanel" hidden={value !== index} id={`simple-tabpanel-${index}`} aria-labelledby={`simple-tab-${index}`} {...other}>
            {value === index && <Box sx={{ p: 0 }}>{children}</Box>}
        </div>
    );
}
LanguageTabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.any.isRequired,
    value: PropTypes.any.isRequired,
};

const AddCategory = props => {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const theme = useTheme();

    const { addCategory, getCategoryDropdownData, getAllLanguages } = props;

    const [tabValue, setTabValue] = useState(0);

    const [allCategories, setAllCategories] = useState([]);
    const [activeLang, setActiveLang] = useState([]);
    const [color, setColor] = useState('#fff');
    const [submitBtnLoader, setSubmitBtnLoader] = useState(false);
    useEffect(() => {
        getCategoryDropdownData().then((response) => {
            setAllCategories(extractHierarchy(response?.data?.result));
        });
        getAllLanguages().then((response) => {
            // console.log("Languages fetched : ", response);
            let filterActiveLang = response?.data?.result && response?.data?.result?.length > 0 ? response.data.result.filter(lang => lang.status === 1) : '';
            setActiveLang(filterActiveLang);
        });
    }, []);

    const initialValues = activeLang?.reduce(
        (acc, lang) => {
            acc[lang.language_code] = ""; // Default value for new form or fetched data for edit form
            return acc;
        },
        {
            isParentCategory: 1, // 1 = Parent Category, 2 = Child Category
            parent_category: {}, // Parent Category object or empty for Parent Category
            category_type: " ", // 1 = product, 2 = service
            Categoryimage: "",
            color: "#FF5A17"
        }
    );
    const validationSchema = Yup.object().shape(
        activeLang.reduce(
            (schema, lang) => {
                schema[lang.language_code] = Yup.string()
                    .trim() // Remove leading and trailing spaces
                    .min(3, 'Category name must be at least 3 characters long') // Validate minimum length
                    .max(52, 'Category name must not exceed 52 characters')
                    .required('Category field is required'); // Ensure the field is not empty
                return schema;
            },
            {
                parent_category: Yup.object()
                    .when("isParentCategory", {
                        is: 2,
                        then: Yup.object().required("Parent Category is required")
                            .test('is-not-empty', 'Parent Category is required',
                                value => value && Object.keys(value).length > 0),
                        otherwise: Yup.object().notRequired()
                    }),

                Categoryimage: Yup.mixed()
                    .required("Picture is required")
                    .test(
                        "FILE_FORMAT",
                        "Please select valid format",
                        (value) => {
                            return value && FILE_SUPPORTED_FORMATS.includes(value?.type);
                        })
                    .test(
                        "FILE_SIZE",
                        "Please select less then 10 mb image",
                        value => {
                            return (value && value.size <= 1024 * 1024 * 10)
                        }
                    ),
                color: Yup.string().required("Color is required")
                    .matches(/^#([0-9A-Fa-f]{6})$/, "Enter valid color code "),

            }

        )
    );
    const onSubmit = async (values) => {
        setSubmitBtnLoader(true);

        const demo = activeLang.reduce((obj, lang) => {
            obj[lang.language_code] = values[lang.language_code];
            return obj;
        }, {})
        const jsonData = JSON.stringify(demo)
        let formData = new FormData()
        formData.append("color", values?.color)
        formData.append("categoryImage", values?.Categoryimage)
        if (values?.parent_category?.id) {
            formData.append("parent", values?.parent_category?.id)
        }
        formData.append("category_name", jsonData)
        // Add category action
        addCategory(formData).then((response) => {
            setSubmitBtnLoader(false);
            navigate("/categories")
            dispatch(
                openSnackbar({
                    open: true,
                    message: response.data.message,
                    variant: 'alert',
                    alert: {
                        color: 'success',
                    },
                    transition: 'Fade',
                    anchorOrigin: { vertical: 'top', horizontal: 'right' },
                })
            )
        }).catch((err) => {
            setSubmitBtnLoader(false)
            dispatch(
                openSnackbar({
                    open: true,
                    message: err?.response?.data.message,
                    variant: 'alert',
                    alert: {
                        color: 'error',
                    },
                    transition: 'Fade',
                    anchorOrigin: { vertical: 'top', horizontal: 'right' },
                })
            );
        })
    }

    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit,
        enableReinitialize: true,
    });
    const [CategoryimagePreview, setCategoryimagePreview] = useState('')
    const handleFileChange = (e) => {
        e.preventDefault();

        let file = e.target.files[0];
        formik.setFieldValue("Categoryimage", e?.target?.files[0]);
        if (file) {
            setCategoryimagePreview(URL.createObjectURL(file))
        }

    };
    const handleRemoveImage = (e) => {
        e.stopPropagation();
        e.preventDefault();
        // Reset the file input value
        const fileInput = document.getElementById('Categoryimage');
        if (fileInput) {
            fileInput.value = ''; // Reset the file input
        }
        formik.setFieldValue("Categoryimage", '');
        setCategoryimagePreview('')

    };
    const handleColorInputChange = (event) => {
        const value = event.target.value;

        // Ensure the value starts with '#' and is a valid hex color
        if (value.length === 0) {
            formik.setFieldValue('color', '#'); // Set to default if empty
        } else if (value[0] === '#') {
            // If the first character is '#', update the color
            formik.setFieldValue('color', value);
        } else {
            // If the first character is not '#', prepend it
            formik.setFieldValue('color', `#${value}`);
        }
    };
    return (
        <>
            <MainCard
                title={
                    <Typography sx={{ color: "#212121", fontSize: "14px" }} variant="h5">
                        Add Category
                    </Typography>
                }
                content={true}
                contentSX={{ paddingBottom: "14px !important", borderTop: "1px solid", borderColor: "#eeeeee" }}
            >
                <form
                    noValidate={true}
                    onSubmit={(e) => {
                        e.preventDefault();
                        formik.handleSubmit(e);
                    }}
                >

                    <Grid container spacing={2}>

                        {/* Parent Category Checker */}
                        <Grid item xs={12} sm={12} lg={12}>
                            <FormControl component="fieldset">
                                <FormLabel component="legend">Is it a parent category ?</FormLabel>
                                <RadioGroup
                                    row
                                    aria-label="isParentCategory"
                                    name="isParentCategory"
                                    value={formik.values.isParentCategory}
                                    onChange={(event) => {
                                        event.preventDefault();

                                        let selectedParentAnswer = Number(event.target.value);

                                        formik.setFieldValue("isParentCategory", selectedParentAnswer);
                                        if (selectedParentAnswer === 1) {
                                            formik.setFieldValue("parent_category", {});
                                            formik.setErrors("parent_category", '')
                                        }
                                    }}
                                >
                                    <FormControlLabel value={Number(1)} control={<Radio />} label="Yes" />
                                    <FormControlLabel value={Number(2)} control={<Radio />} label="No" />
                                </RadioGroup>
                            </FormControl>
                        </Grid>


                        {/* Child Category Selector */}
                        {formik.values.isParentCategory === 2 && (
                            <Grid item xs={12} sm={12}>
                                <Typography variant="h5" gutterBottom sx={{ paddingBottom: "5px" }}>
                                    Select Parent Category<span style={{ color: "red" }}>*</span>
                                </Typography>
                                <Autocomplete
                                    // disablePortal
                                    id="parent_category"
                                    name="parent_category"
                                    options={allCategories}
                                    disableClearable
                                    value={formik.values.parent_category?.label}
                                    onChange={(event, newValue) => {
                                        formik.setFieldValue("parent_category", newValue);
                                    }}
                                    // getOptionSelected={(option, value) => option.id === value.id}
                                    // getOptionLabel={(option) => option.category_name}
                                    renderOption={(props, option) => (
                                        <Box component="li" {...props} key={option.label} sx={{ fontSize: 14, padding: 1 }}>
                                            {option.category_name}
                                        </Box>
                                    )}
                                    sx={{ width: 300 }}
                                    renderInput={(params) =>
                                        <TextField
                                            {...params}
                                            placeholder="Parent Category"
                                            helperText={formik.touched.parent_category && formik.errors.parent_category}
                                            error={formik.touched.parent_category && Boolean(formik.errors.parent_category)}
                                            sx={{
                                                "& .MuiFormHelperText-root": { marginLeft: "0px", }
                                            }}
                                        />
                                    }
                                />
                            </Grid>
                        )}

                        {/* Category Type Selector */}

                        <Grid item xs={12} sm={6} md={4} lg={4} sx={{ mb: 2 }}>
                            <Typography variant="h5" gutterBottom   >
                                Select Picture <span style={{ color: "red" }}>*</span>
                            </Typography>
                            <TextField
                                type="file"
                                inputProps={{ accept: "image/*" }}
                                id="Categoryimage"
                                name="Categoryimage"
                                onChange={handleFileChange}
                                error={formik.touched.Categoryimage && formik.errors.Categoryimage}
                                fullWidth

                            />
                            <Typography variant="body1" component="p" sx={{ mt: 0.5 }}>
                                (Note: Only jpg, jpeg, png and svg types allowed)
                            </Typography>
                            {formik.touched.Categoryimage && formik.errors.Categoryimage && (
                                <Typography component="p" variant="body2" sx={{ color: "#f65236", padding: "4px" }}>
                                    {formik.errors.Categoryimage}
                                </Typography>
                            )}
                            {formik.values.Categoryimage && !formik.errors.Categoryimage &&
                                <label
                                    htmlFor="Categoryimage"
                                    style={{
                                        position: "relative",
                                        border: "1px dashed #DBDBDB",
                                        borderRadius: "8px",
                                        height: "150px", // Adjust height to fit the layout
                                        display: "flex",
                                        flexDirection: "column",
                                        textAlign: "center",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        color: "#5837AB",
                                        overflow: "hidden",
                                        width: "100%", // Ensure full width
                                        marginTop: "15px", // Reduced margin to bring tabs closer
                                    }}
                                >
                                    {formik.values.Categoryimage ? (
                                        <div
                                            style={{
                                                position: "relative",
                                                width: "100%",
                                                height: "100%",
                                            }}
                                        >
                                            <img
                                                src={CategoryimagePreview}
                                                alt="preview"
                                                style={{
                                                    width: "auto",
                                                    height: "100%",
                                                    maxWidth: "100%",
                                                    maxHeight: "100%",
                                                    borderRadius: "8px",
                                                    objectFit: "contain",
                                                }}
                                            />
                                            <IconButton
                                                onClick={handleRemoveImage}
                                                sx={{
                                                    position: "absolute",
                                                    top: 8,
                                                    right: 8,
                                                    color: 'white',
                                                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                                                    '&:hover': {
                                                        backgroundColor: 'rgba(0, 0, 0, 0.7)',
                                                    }
                                                }}
                                            >
                                                <CancelIcon sx={{ fontSize: 17 }} />
                                            </IconButton>
                                        </div>
                                    ) : (
                                        <>
                                            <img
                                                src={AddCoverImg}
                                                alt="add-cover-image"
                                                style={{
                                                    paddingBottom: "8px",
                                                    cursor: "pointer",
                                                    width: "auto",
                                                }}
                                            />
                                            <Typography variant="body2" color="textSecondary">
                                                Add Photo
                                            </Typography>
                                        </>
                                    )}
                                </label>}
                        </Grid>
                        <Grid item xs={12} sm={12} lg={1}></Grid>
                        <Grid item xs={12} sm={12} lg={3.5}>
                            <Typography variant="h5" gutterBottom   >
                                Select Color <span style={{ color: "red" }}>*</span>
                            </Typography>
                            <TextField
                                fullWidth
                                variant="outlined"
                                helperText={
                                    formik.touched.color && formik.errors.color
                                }
                                error={formik.touched.color && Boolean(formik.errors.color)}
                                sx={{
                                    "& .MuiFormHelperText-root": { marginLeft: "0px", },
                                    marginBottom: "10px"
                                }}
                                value={formik.values.color}
                                onChange={ // Update Formik state
                                    handleColorInputChange}
                            />

                            <ColorPicker name="color"
                                color={formik.values.color}
                                onChange={color => {
                                    formik.setFieldValue("color", color.hex); // Update Formik state
                                }
                                }
                                hideInputs={true}
                                theme={{
                                    background: '#FFF0EA',

                                    borderColor: 'gray',
                                    borderRadius: '8px',
                                    width: "293px"

                                }}
                            />



                        </Grid>
                        {/* Category Name */}
                        <Grid item xs={12} sm={12}>
                            {activeLang.length > 1 && (
                                <>
                                    <Tabs
                                        value={tabValue}
                                        indicatorColor="secondary"
                                        textColor="secondary"
                                        onChange={(e, newTabValue) => setTabValue(newTabValue)}
                                        variant="scrollable"
                                        aria-label="language tabs"
                                        sx={{
                                            "& a": {
                                                minHeight: "auto",
                                                px: 1,
                                                pb: 2,
                                                mr: 2.25,
                                                mt: 1, // Reduced margin-top for tabs
                                                color: theme.palette.grey[600],
                                                display: "flex",
                                                flexDirection: "row",
                                                alignItems: "center",
                                                justifyContent: "center",
                                            },
                                            mb: 2,
                                        }}
                                    >
                                        {activeLang.map((lang, i) => (
                                            <Tab
                                                label={
                                                    <>
                                                        {lang.language_name}
                                                        {formik.errors[lang.language_code] && formik.touched[lang.language_code] && (
                                                            <ErrorOutlineIcon color="error" fontSize="small" sx={{ ml: 1 }} />
                                                        )}
                                                    </>
                                                }
                                                component={Link}
                                                to="#"
                                                iconPosition="end"
                                                key={lang.language_code}
                                            />
                                        ))}
                                    </Tabs>
                                    {activeLang.map((lang, i) => (
                                        <LanguageTabPanel value={tabValue} index={i} key={lang.language_code}>
                                            <Grid container spacing={1}>
                                                <Grid item lg={6} xs={12}>
                                                    <Typography variant="h5" gutterBottom sx={{ marginBottom: "15px" }}>
                                                        {formik.values.isParentCategory === 1 ? "Enter Parent Category" : "Enter Child Category"}<span style={{ color: "red" }}>*</span>
                                                    </Typography>
                                                    <TextField
                                                        {...formik.getFieldProps(lang.language_code)}
                                                        fullWidth
                                                        label={`Category Name (${String(lang?.language_name)?.charAt(0)?.toUpperCase() + String(lang?.language_name).slice(1)})`}
                                                        variant="outlined"
                                                        helperText={
                                                            formik.touched[lang.language_code] && formik.errors[lang.language_code]
                                                        }
                                                        error={formik.touched[lang.language_code] && Boolean(formik.errors[lang.language_code])}
                                                        sx={{
                                                            "& .MuiFormHelperText-root": { marginLeft: "0px", }
                                                        }}
                                                    />
                                                </Grid>
                                            </Grid>
                                        </LanguageTabPanel>
                                    ))}
                                </>
                            )}
                            {activeLang.length === 1 && (
                                <>
                                    <Typography variant="h5" gutterBottom sx={{ marginBottom: "15px" }}>
                                        {formik.values.isParentCategory === 1 ? "Enter Parent Category" : "Enter Child Category"}<span style={{ color: "red" }}>*</span>
                                    </Typography>
                                    <TextField
                                        {...formik.getFieldProps(activeLang[0].language_code)}
                                        fullWidth
                                        label={`Category Name (${activeLang[0].language_name})`}
                                        variant="outlined"
                                        margin="normal"
                                        helperText={formik.touched[activeLang[0].language_code] && formik.errors[activeLang[0].language_code]}
                                        error={formik.touched[activeLang[0].language_code] && Boolean(formik.errors[activeLang[0].language_code])}
                                        sx={{
                                            "& .MuiFormHelperText-root": { marginLeft: "0px", },
                                            margin: "8px 0px"
                                        }}
                                    />
                                </>
                            )}
                        </Grid>
                        {/* Submit Button */}
                        <Grid item xs={12} sx={{ display: "flex", justifyContent: "center", pt: "0px !important", mt: 1, borderTop: "1px solid", borderColor: "#eeeeee" }}>
                            <Box>
                                <Button
                                    variant="outlined"
                                    color="error"
                                    sx={{
                                        mt: 1,
                                        borderColor: 'gray',
                                        color: 'gray',
                                        '&:hover': { borderColor: 'gray' }
                                    }}
                                    onClick={() => navigate("/categories")}
                                    disabled={submitBtnLoader}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    color="secondary"
                                    disabled={submitBtnLoader}
                                    sx={{ color: "#ffffff", mt: 1, ml: 1.5 }}
                                    startIcon={!submitBtnLoader && <SaveIcon />}
                                >
                                    {submitBtnLoader ? (<CircularProgress variant="indeterminate" color="inherit" size={24} />) : ("Save")}
                                </Button>
                            </Box>
                        </Grid>

                    </Grid>
                </form>
            </MainCard>
        </>
    )
}

AddCategory.propTypes = {
    getAllLanguages: PropTypes.func,
    addCategory: PropTypes.func.isRequired,
    getCategoryDropdownData: PropTypes.func.isRequired
}

export default connect(null, {
    addCategory,
    getCategoryDropdownData,
    getAllLanguages
})(AddCategory)