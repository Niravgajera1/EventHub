import { useState, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { Link, useParams, useNavigate } from "react-router-dom";
// project-imports
import { useDispatch } from "store";
import MainCard from "ui-component/cards/MainCard";
// import { MockLanguageData } from "Helpers/MockData";
import { openSnackbar } from "store/slices/snackbar";
import CloseIcon from "@mui/icons-material/Close";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import CancelIcon from "@mui/icons-material/Cancel";
import EditIcon from '@mui/icons-material/Edit';
import SaveAsIcon from '@mui/icons-material/SaveAs';



// material-ui imports
import {
    Grid,
    Box,
    Tab,
    Tabs,
    Typography,
    TextField,
    Button,
    CircularProgress,
    MenuItem,
    Select,
    InputLabel,
    FormControl,
    IconButton,
    InputAdornment,
    Skeleton,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

// third-party
import { connect, useSelector } from "react-redux";
import { useFormik } from "formik";
// import ImageResize from "quill-image-resize-module-react";
// Quill.register("modules/imageResize", ImageResize);
import AddCoverImg from "assets/images/addPhoto.svg";
import "quill/dist/quill.snow.css";
import { getAllLanguages } from "store/slices/languageAction";
import { getCategoryDropdownData, updateCategory, getCategoryDetails } from "store/slices/categoryAction";
import { extractHierarchy } from "utils/categoryUtils";
import * as Yup from "yup";
import ColorPicker from 'react-pick-color';
import { FILE_SUPPORTED_FORMATS } from "Helpers/Validation";


function TabPanel({ children, value, index, ...other }) {
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 0 }}>{children}</Box>}
        </div>
    );
}
TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.any.isRequired,
    value: PropTypes.any.isRequired,
};

const EditCategory = (props) => {
    const {
        updateCategory,
        getAllLanguages,
        getCategoryDropdownData,
        getCategoryDetails
    } = props;
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const theme = useTheme();
    //   const { setFieldValue, setErrors } = useFormikContext();

    const [tabValue, setTabValue] = useState(0);

    const [submitBtnLoader, setSubmitBtnLoader] = useState(false);

    const [uiLoading, setUiLoading] = useState(true);

    const [isParentCategory, setIsParentCategory] = useState("no");

    const [selectedDropdownId, setSelectedDropdownId] = useState('');

    const [selectedDropdownOption, setSelectedDropdownOption] = useState('');

    const [searchQuery, setSearchQuery] = useState("");

    const [categoryName, setCategoryName] = useState({});

    const [showDropdown, setShowDropdown] = useState(false)

    const [currentMemberPhoto, setCurrentMemberPhoto] = useState('')

    const [currentMemberPhotoFile, setCurrentMemberPhotoFile] = useState('')

    const [validationError, setValidationError] = useState({
        selectedDropdown: "",
    });

    const [selectedCategoryError, setSelectedCategoryError] = useState('');
    const fileInputRef = useRef(null);
    const textFieldRef = useRef(null);

    const allLanguage = useSelector((state) => state.languageReducer);
    const { languages } = allLanguage;
    console.log('languages: ', languages);
    let ActiveLan =
        languages && languages?.length > 0
            ? languages?.filter((e) => e.status === 1)
            : [];



    useEffect(() => {
        setUiLoading(true)
        getCategoryDropdownData();
        getAllLanguages().then((res) => {
            let temArra = [];
            res.data.result.forEach((a) => temArra.push(a.language_code));
            const initialCategoryName = {};
            res.data.result.forEach((lang) => {
                initialCategoryName[lang.language_code] = categoryName[lang.language_code] || "";
            });
            setCategoryName(initialCategoryName);
        });

    }, []);
    useEffect(() => {
        if (languages?.length > 0) {
            getCategoryDetails(id)
                .then((res) => {

                    const { category_name, categoryImage, color, parent, parentName } = res.data.result;
                    if (parent) {
                        setShowDropdown(true)
                        setSelectedDropdownOption({
                            id: parent,
                            name: parentName.en
                        })
                        setSelectedDropdownId(parent)
                    }
                    const initialCategoryValues = {};
                    ActiveLan.forEach((lang) => {
                        initialCategoryValues[lang.language_code] = category_name[lang.language_code] || "";
                    });
                    formik.setValues({
                        ...initialCategoryValues,
                        MemberPhoto: categoryImage, // Or existing image URL
                        color: color
                    });

                    setUiLoading(false)
                }).catch((error) => {
                    console.log(error);
                })
        }
    }, [languages])


    const allDropdown = useSelector((state) => state.categoryReducer);
    const { category_dropdown_data } = allDropdown;

    const hierarchy = extractHierarchy(category_dropdown_data);

    const handleChangeDropdown = (event) => {
        const selectedOption = event.target.value;
        setSelectedDropdownOption(selectedOption);
        setSelectedDropdownId(event.target.value?.id);

    };

    const handleSearchChange = (event) => {
        setSearchQuery(event.target.value);
    };

    const filteredOptions = hierarchy.filter((option) =>
        option.category_name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const stopPropagation = (e) => {
        e.stopPropagation();
    };

    const clearSearch = () => {
        setSearchQuery("");
    };



    const handleFileChange = (e) => {
        e.preventDefault();
        const file = e.target.files[0];
        // if (!file) {
        //     formik.setFieldError("MemberPhoto", "Please select cover photo");
        // }

        if (typeof formik.values.MemberPhoto === 'string' && formik.values.MemberPhoto.startsWith('http')) {
            // MemberPhoto is a URL
            if (file) {

                setCurrentMemberPhoto(URL.createObjectURL(file))
                setCurrentMemberPhotoFile(file)
            }

        }
        else if (file instanceof File) {
            formik.setFieldValue("MemberPhoto", file);
        }
        formik.setFieldError("MemberPhoto", "")



    };

    // Handle removing the current image
    const handleRemoveCurrentImage = (e) => {
        e.stopPropagation();
        e.preventDefault();
        setCurrentMemberPhoto('')
        setCurrentMemberPhotoFile('')
        const fileInput = document.getElementById('MemberPhoto');
        if (fileInput) {
            fileInput.value = ''; // Reset the file input
        }
        formik.setFieldError("MemberPhoto", "")



    };

    // Handle removing the original image
    const handleRemoveOriginalImage = (e) => {
        e.stopPropagation();
        e.preventDefault();
        formik.setFieldValue("MemberPhoto", ""); // Update Formik to placeholder or null
        const fileInput = document.getElementById('MemberPhoto');
        if (fileInput) {
            fileInput.value = ''; // Reset the file input
        }
        formik.setFieldError("MemberPhoto", "")
    };

    const generateImageSrc = (fileOrUrl) => {

        if (typeof fileOrUrl === 'string') {
            // If it's a string, assume it's a URL
            return fileOrUrl;
        }
        if (fileOrUrl instanceof File || fileOrUrl instanceof Blob) {
            // If it's a File or Blob, create a URL
            return URL.createObjectURL(fileOrUrl);
        }
    };

    // Function to trigger file input click
    const handleOpenFile = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const validationSchema = Yup.object().shape(
        ActiveLan.reduce(
            (schema, lang) => {
                schema[lang.language_code] = Yup.string()
                    .trim() // Remove leading and trailing spaces
                    .min(3, 'Category name must be at least 3 characters long') // Validate minimum length
                    .max(52, 'Category name must not exceed 52 characters')
                    .required('Category field is required'); // Ensure the field is not empty
                return schema;
            },
            {

                MemberPhoto: Yup.mixed()
                    .test('is-url-or-file', 'Picture is required', value => {
                        // Check if the value is a URL or a file
                        return typeof value === 'string' || (value && value instanceof File);
                    })
                    .test(
                        'FILE_FORMAT',
                        'Invalid file format',
                        value => {
                            // If it's a string (URL), it's valid
                            if (typeof value === 'string' && !currentMemberPhotoFile) return true
                            if (typeof value === 'string' && currentMemberPhotoFile) {
                                return FILE_SUPPORTED_FORMATS.includes(currentMemberPhotoFile?.type);
                            }
                            // If it's a file, validate format                          
                            return value && FILE_SUPPORTED_FORMATS.includes(value?.type);
                        }
                    )
                    .test(
                        'FILE_SIZE',
                        'Please select a file smaller than 10 MB',
                        value => {
                            // If it's a string (URL), it's valid
                            if (typeof value === 'string') return true;
                            // If it's a file, validate size
                            return value && value.size <= 1024 * 1024 * 10;
                        }
                    ),
                color: Yup.string().required("Color is required")
                    .matches(/^#([0-9A-Fa-f]{6})$/, "Enter valid color code ")
            })

    );

    const onSubmit = (values, actions) => {

        let errors = {};
        let hasErrors = false;


        // Trim spaces and validate fields for each language
        ActiveLan.forEach((lang) => {
            if (values[lang.language_code]) {
                // Trim the value
                values[lang.language_code] = values[lang.language_code].trim();

                // Check for minimum length requirement
                if (values[lang.language_code].length < 3) {
                    errors[lang.language_code] = "Category name must be at least 3 characters long";
                }
            } else {
                // Check if the field is required
                errors[lang.language_code] = "This field is required";
            }
        });

        // Validate selectedCategory
        if (!isParentCategory && !selectedDropdownId) {
            setSelectedCategoryError("Please select a category");
            hasErrors = true;
        } else {
            setSelectedCategoryError('');
        }



        // If there are any errors, do not submit the form
        if (Object.keys(errors).length > 0) {
            actions.setSubmitting(false);
            return;
        }

        // If there are any errors, do not submit the form
        if (hasErrors) {

            actions.setSubmitting(false);
            return;
        }


        // Handle form submission
        const formData = new FormData();

        const { MemberPhoto, color, ...dataWithoutPhoto } = values;
        const jsonData = JSON.stringify(dataWithoutPhoto);
        formData.append("category_name", jsonData);
        if (currentMemberPhoto) {

            formData.append("categoryImage", currentMemberPhotoFile);
        }
        else {
            formData.append("categoryImage", values.MemberPhoto);

        }
        formData.append("parent", selectedDropdownId ? selectedDropdownId : "");
        formData.append("color", color);


        setSubmitBtnLoader(true)

        // Update category Action
        updateCategory(id, formData)
            .then((res) => {
                setSubmitBtnLoader(false)
                navigate("/categories")
                dispatch(
                    openSnackbar({
                        open: true,
                        message: res.data.message,
                        variant: 'alert',
                        alert: {
                            color: 'success',
                        },
                        transition: 'Fade',
                        anchorOrigin: { vertical: 'top', horizontal: 'right' },
                    })
                )
            })
            .catch((err) => {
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

    };

    const formik = useFormik({
        initialValues: ActiveLan.reduce(
            (acc, lang) => {
                acc[lang.language_code] = "";
                return acc;
            },
            { MemberPhoto: "" }
        ),
        validationSchema,
        onSubmit,

    });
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
                    <Typography sx={{ fontSize: "14px" }} variant="h5">
                        Edit Category
                    </Typography>
                }
                content={true}
                contentSX={{ paddingBottom: "14px !important" }}
            >
                <form
                    noValidate={true}
                    onSubmit={(e) => {
                        e.preventDefault();
                        formik.handleSubmit(e);
                    }}
                >

                    <Grid container spacing={2}>
                        {/* Drop Down of All Categories */}
                        {showDropdown && (
                            <Grid item lg={12} sm={12} md={12}>
                                <Grid item lg={6} xs={12} sm={12}>
                                    {!uiLoading && (
                                        <Typography variant="h5" gutterBottom >
                                            Select Parent Category <span style={{ color: "red" }}>*</span>
                                        </Typography>
                                    )}

                                    <FormControl fullWidth sx={{ marginTop: 1 }}>
                                        {uiLoading ? (
                                            <Skeleton
                                                variant="rectangular"
                                                height={56} // Matches the default height of the Select field
                                                width="100%"
                                                sx={{ borderRadius: 1 }}
                                            />
                                        ) : (
                                            <>
                                                <InputLabel id="select-label">Select Parent Category</InputLabel>
                                                <Select
                                                    label='Select Parent Category'
                                                    name="parent"
                                                    onClose={clearSearch}
                                                    onChange={handleChangeDropdown}
                                                    value={selectedDropdownOption}
                                                    renderValue={(selected) => (selected ? selected.name : "")}
                                                    error={Boolean(validationError.selectedDropdown)}
                                                    MenuProps={{
                                                        anchorOrigin: {
                                                            vertical: "bottom",
                                                            horizontal: "right",
                                                        },
                                                        transformOrigin: {
                                                            vertical: "top",
                                                            horizontal: "right",
                                                        },
                                                        getContentAnchorEl: null,
                                                    }}
                                                >
                                                    <MenuItem onClick={(e) => e.stopPropagation()}>
                                                        <TextField
                                                            inputRef={textFieldRef}
                                                            value={searchQuery}
                                                            onChange={handleSearchChange}
                                                            onMouseDown={stopPropagation}
                                                            onKeyDown={stopPropagation}
                                                            onClick={stopPropagation}
                                                            placeholder="Search..."
                                                            fullWidth
                                                            InputProps={{
                                                                disableUnderline: true,
                                                                endAdornment: (
                                                                    <InputAdornment position="end">
                                                                        {searchQuery && (
                                                                            <IconButton onClick={clearSearch} edge="end">
                                                                                <CloseIcon />
                                                                            </IconButton>
                                                                        )}
                                                                    </InputAdornment>
                                                                ),
                                                            }}
                                                        />
                                                    </MenuItem>

                                                    {filteredOptions.map((option) => (
                                                        <MenuItem
                                                            key={option.id}
                                                            value={{
                                                                name: option.
                                                                    category_name
                                                                , id: option.id
                                                            }}
                                                            sx={{ color: option.level === 0 ? "black" : " " }}
                                                        >
                                                            {Array(option.level).fill("\u00A0").join("\u00A0")}
                                                            {option.category_name}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                            </>
                                        )}
                                        {validationError.selectedDropdown && (
                                            <Typography variant="caption" color="error">
                                                {validationError.selectedDropdown}
                                            </Typography>
                                        )}
                                    </FormControl>
                                </Grid>
                            </Grid>
                        )}

                        {/* Image Upload */}
                        <Grid item lg={3} md={4} sm={4} xs={12} >
                            {!uiLoading && (
                                <Typography variant="h5" gutterBottom >
                                    Select Picture <span style={{ color: "red" }}>*</span>
                                </Typography>
                            )}
                            {uiLoading ? (
                                <Skeleton variant="rectangular" height={45} width="100%" />
                            ) : (<>
                                <TextField
                                    type="file"
                                    inputProps={{ accept: "image/*" }}
                                    id="MemberPhoto"
                                    name="MemberPhoto"
                                    onChange={handleFileChange}
                                    fullWidth
                                    inputRef={fileInputRef}
                                    sx={{
                                        "& .MuiFormHelperText-root": { marginLeft: "0px", }
                                    }}

                                />
                                <Typography variant="body1" component="p" sx={{ mt: 0.5 }}>
                                    (Note: Only jpg, jpeg, png and svg types allowed)
                                </Typography>
                            </>
                            )}
                            {formik.touched.MemberPhoto && formik.errors.MemberPhoto && (
                                <Typography component="p" variant="body2" sx={{ color: "red" }}>
                                    {formik.errors.MemberPhoto}
                                </Typography>
                            )}
                            {uiLoading ? (
                                <Skeleton sx={{ marginTop: 4 }} variant="rectangular" width="100%" height="100px" />
                            ) : (
                                <label
                                    htmlFor="MemberPhoto"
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
                                    {formik.values.MemberPhoto && currentMemberPhoto ? (
                                        <>
                                            <img
                                                src={currentMemberPhoto}
                                                alt="preview"
                                                style={{
                                                    width: 'auto',
                                                    height: '100%',
                                                    maxWidth: '100%',
                                                    maxHeight: '100%',
                                                    borderRadius: '8px',
                                                    objectFit: 'contain',
                                                }}
                                            />
                                            <IconButton
                                                onClick={handleOpenFile} // Replace with your edit handler
                                                sx={{
                                                    position: 'absolute',
                                                    top: '50%',
                                                    left: '50%',
                                                    transform: 'translate(-50%, -50%)',
                                                    color: 'white',
                                                    backgroundColor: 'rgba(128, 128, 128, 0.5)',
                                                    '&:hover': {
                                                        backgroundColor: 'rgba(128, 128, 128, 0.7)',
                                                    },
                                                    width: 40,
                                                    height: 40,
                                                    borderRadius: '50%',
                                                }}
                                            >
                                                <EditIcon sx={{ fontSize: 24 }} />
                                            </IconButton>
                                            <IconButton
                                                onClick={handleRemoveCurrentImage}
                                                sx={{
                                                    position: 'absolute',
                                                    top: 3,
                                                    right: 3,
                                                    color: 'white',
                                                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                                                    '&:hover': {
                                                        backgroundColor: 'rgba(0, 0, 0, 0.7)',
                                                    },
                                                    width: 35,
                                                    height: 35,
                                                    borderRadius: '50%',
                                                }}
                                            >
                                                <CancelIcon sx={{ fontSize: 17 }} />
                                            </IconButton>
                                        </>
                                    ) : formik.values.MemberPhoto ? (
                                        <>
                                            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                                                <img
                                                    src={generateImageSrc(formik.values.MemberPhoto)}
                                                    alt="original"
                                                    style={{
                                                        width: 'auto',
                                                        height: '100%',
                                                        maxWidth: '100%',
                                                        maxHeight: '100%',
                                                        borderRadius: '8px',
                                                        objectFit: 'contain',
                                                    }}
                                                />
                                                <IconButton
                                                    onClick={handleOpenFile} // Replace with your edit handler
                                                    sx={{
                                                        position: 'absolute',
                                                        top: '50%',
                                                        left: '50%',
                                                        transform: 'translate(-50%, -50%)',
                                                        color: 'white',
                                                        backgroundColor: 'rgba(128, 128, 128, 0.5)',
                                                        '&:hover': {
                                                            backgroundColor: 'rgba(128, 128, 128, 0.7)',
                                                        },
                                                        width: 40,
                                                        height: 40,
                                                        borderRadius: '50%',
                                                    }}
                                                >
                                                    <EditIcon sx={{ fontSize: 24 }} />
                                                </IconButton>
                                                <IconButton
                                                    onClick={handleRemoveOriginalImage}
                                                    sx={{
                                                        position: 'absolute',
                                                        top: 3,
                                                        right: 3,
                                                        color: 'white',
                                                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                                                        '&:hover': {
                                                            backgroundColor: 'rgba(0, 0, 0, 0.7)',
                                                        },
                                                        width: 35,
                                                        height: 35,
                                                        borderRadius: '50%',
                                                    }}
                                                >
                                                    <CancelIcon sx={{ fontSize: 22 }} />
                                                </IconButton>
                                            </div>
                                        </>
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
                                            Add Photo
                                        </>
                                    )}
                                </label>
                            )}
                        </Grid>
                        <Grid item xs={12} sm={12} lg={1}></Grid>
                        <Grid item xs={12} sm={12} lg={3.5}>
                            {uiLoading ?
                                <Skeleton
                                    variant="rectangular"
                                    height={76} // Matches the default height of the Select field
                                    width="100%"
                                    sx={{ borderRadius: 1 }}
                                /> : <>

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
                                </>
                            }

                        </Grid>
                        {/* Main Content */}
                        <Grid item lg={12} md={12} sm={12} >

                            {/* Render Tabs only if more than one language */}
                            {ActiveLan.length > 1 && (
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
                                        {ActiveLan.map((lang, i) => (
                                            <Tab
                                                label={
                                                    <>
                                                        {uiLoading ? (
                                                            <Skeleton animation="wave" height={30} width={100} />
                                                        ) : (
                                                            <>
                                                                {lang.language_name}
                                                                {formik.errors[lang.language_code] && formik.touched[lang.language_code] && (
                                                                    <ErrorOutlineIcon color="error" fontSize="small" sx={{ ml: 1 }} />
                                                                )}
                                                            </>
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
                                    {ActiveLan.map((lang, i) => (
                                        <TabPanel value={tabValue} index={i} key={lang.language_code}>
                                            <Grid container spacing={1}>
                                                <Grid item lg={6} xs={12}>
                                                    {uiLoading ? (
                                                        <Skeleton variant="rectangular" height={60} width="100%" sx={{ borderRadius: 1 }} />
                                                    ) : (
                                                        <>
                                                            <Typography sx={{ marginBottom: "15px" }} variant="h5" gutterBottom>
                                                                {isParentCategory === "yes"
                                                                    ? "Enter Parent Category"
                                                                    : "Enter Child Category"}
                                                                <span style={{ color: "red" }}>*</span>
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
                                                        </>
                                                    )}
                                                </Grid>
                                            </Grid>
                                        </TabPanel>
                                    ))}
                                </>
                            )}

                            {/* Render Single Language TabPanel if only one language */}
                            {ActiveLan.length === 1 && (
                                <TabPanel value={0} index={0} key={ActiveLan[0].language_code}>
                                    <Grid container spacing={1}>
                                        <Grid item xs={12}>
                                            {uiLoading ? (
                                                <Skeleton variant="rectangular" height={60} width="100%" sx={{ borderRadius: 1 }} />
                                            ) : (
                                                <>
                                                    <Typography sx={{ marginBottom: "15px" }} variant="h5" gutterBottom>
                                                        {isParentCategory === "yes"
                                                            ? "Enter Parent Category"
                                                            : "Enter Child Category"}
                                                        <span style={{ color: "red" }}>*</span>
                                                    </Typography>
                                                    <TextField

                                                        {...formik.getFieldProps(ActiveLan[0].language_code)}
                                                        fullWidth
                                                        label={`Category Name (${ActiveLan[0].language_name})`}
                                                        variant="outlined"
                                                        helperText={
                                                            formik.touched[ActiveLan[0].language_code] && formik.errors[ActiveLan[0].language_code]
                                                        }
                                                        error={formik.touched[ActiveLan[0].language_code] && Boolean(formik.errors[ActiveLan[0].language_code])}
                                                        sx={{
                                                            "& .MuiFormHelperText-root": { marginLeft: "0px", }
                                                        }}
                                                    />
                                                </>
                                            )}
                                        </Grid>
                                    </Grid>
                                </TabPanel>
                            )}
                        </Grid>

                        {/* Buttons */}
                        {uiLoading ? (
                            <Grid item xs={12} sm={12} sx={{ display: "flex", justifyContent: "center", gap: "10px" }}>
                                <Skeleton animation="wave" variant="text" height={50} width={100} />
                                <Skeleton animation="wave" variant="text" height={50} width={100} />
                            </Grid>
                        ) : (
                            <Grid item xs={12} sm={12} sx={{ display: "flex", justifyContent: "center", pt: "0px !important", borderTop: "1px solid", borderColor: "#eeeeee", mt: "10px" }}>
                                <Box>
                                    <Button
                                        variant="outlined"

                                        sx={{
                                            mt: 1, borderColor: 'gray',
                                            color: 'gray', borderRadius: "4px",
                                            '&:hover': { borderColor: 'gray' }
                                        }}
                                        onClick={() => navigate("/categories")}
                                        disabled={submitBtnLoader}
                                    >
                                        Cancel
                                    </Button>

                                    <Button
                                        type="submit" s
                                        variant="contained"
                                        color="secondary"
                                        disabled={submitBtnLoader}
                                        sx={{ color: "#ffffff", mt: 1, ml: 1.5 }}
                                        startIcon={<SaveAsIcon />}
                                    >
                                        {submitBtnLoader ? (
                                            <CircularProgress variant="indeterminate" color="inherit" size={24} />
                                        ) : (
                                            "Update"
                                        )}
                                    </Button>
                                </Box>
                            </Grid>
                        )}
                    </Grid>

                </form>
            </MainCard>


        </>
    );
};

const mapStateToProps = (state) => ({
    auth: state.auth,
});
export default connect(mapStateToProps, {
    getCategoryDropdownData,

    getAllLanguages,
    updateCategory,
    getCategoryDetails
})(EditCategory);
