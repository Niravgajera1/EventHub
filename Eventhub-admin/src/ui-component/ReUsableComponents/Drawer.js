import React, { useEffect, useState, useRef } from 'react';
import { useFormik } from 'formik';
import {
    Drawer,
    Button,
    TextField,
    Grid,
    Box,
    FormHelperText,
    Typography,
    IconButton,
    CircularProgress,
    Dialog,
    DialogContent,
    DialogActions,
    FormControl,
    InputLabel,
    Select,
    MenuItem,

} from '@mui/material';
import PropTypes from 'prop-types';
import * as Yup from 'yup';
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate } from 'react-router-dom';
import { dispatch } from 'store';
import { openSnackbar } from 'store/slices/snackbar';
import { getCroppedImg } from 'utils/cropImage';

import Cropper from 'react-easy-crop';

const TemporaryDrawer = ({ enableImageCropping, open, handleDrawerClose, title, fields, validationSchema, apiAction, mode, initialData, ServiceId, callMe, goBack, isFormData, allowedImageTypes, isSlug }) => {

    const [originalImage, setOriginalImage] = useState(null);


    const [buttonLoading, setButtonLoading] = useState(false)
    const [imagePreview, setImagePreview] = useState(null);
    const [videoPreview, setVideoPreview] = useState(null);

    const [isImageSelected, setIsImageSelected] = useState(false);
    const [isCroppedImage, setIsCroppedImage] = useState(false);

    const fileInputRef = useRef(null);
    const [croppedImage, setCroppedImage] = useState(null);

    const [cropDialogOpen, setCropDialogOpen] = useState(false);
    const [cropConfig, setCropConfig] = useState({
        crop: { x: 0, y: 0 },
        zoom: 1,
        aspect: 1 / 1,
    });
    const navigate = useNavigate()

    const imageField = fields.find((field) => field.type === 'image');
    const imageFieldKey = imageField?.id || null;
    const videoField = fields.find((field) => field.type === 'video');
    const videoFieldKey = videoField?.id || null;

    useEffect(() => {
        if (imageFieldKey && initialData[imageFieldKey]) {
            setImagePreview(initialData[imageFieldKey]);
            setOriginalImage(initialData[imageFieldKey]);
        }
        if (videoFieldKey && initialData[videoFieldKey]) {
            setVideoPreview(initialData[videoFieldKey]);
        }

    }, [imageFieldKey, videoFieldKey, initialData]);

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: fields.reduce((acc, field) => {
            acc[field.id] =
                field.type === 'image' || field.type === 'video'
                    ? initialData[field.id] || null
                    : initialData[field.id] || '';
            return acc;
        }, {}),
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            let payload;

            if (isFormData) {
                const formData = new FormData();
                for (const fieldId in values) {
                    const value = values[fieldId];
                    if (['image', 'video'].includes(fieldId)) {
                        if (value instanceof File) {
                            formData.append(fieldId, value)
                        } else if (!value && initialData[fieldId]) {
                            formData.append(fieldId, initialData[fieldId]);
                        }
                    } else {
                        formData.append(fieldId, value)
                    }
                }
                if (ServiceId) {
                    formData.append('parent', ServiceId);
                }
                payload = formData;
                // for (let pair of formData.entries()) {
                //     console.log(pair[0], pair[1]);
                // }
            }
            else {
                const jsonObject = {};
                for (const fieldId in values) {
                    const value = values[fieldId];
                    jsonObject[fieldId] = value;
                }
                payload = jsonObject;
            }

            try {
                setButtonLoading(true)

                const apiUrl = mode === "edit" ? (isSlug ? apiAction(initialData.slug, payload) : apiAction(initialData._id, payload)) : apiAction(payload);
                await apiUrl
                    .then((res) => {
                        dispatch(
                            openSnackbar({
                                open: true,
                                message: res?.data?.message,
                                variant: "alert",
                                alert: {
                                    color: "success",
                                },
                                transition: "Fade",
                                anchorOrigin: { vertical: "top", horizontal: "right" },
                            })
                        );
                        handleDrawerClose()
                    })
                    .catch((err) => {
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
                    .finally(() => {
                        callMe()
                        navigate(goBack);
                        setButtonLoading(false)
                        setImagePreview(null)
                        setOriginalImage(null)
                        setVideoPreview(null)
                        formik.resetForm()

                    })

            } catch (error) {
                console.error("API action failed:", error);
            }

        },
    });

    const blobToFile = (blob, fileName) => {

        return new File([blob], fileName, {
            type: blob.type,
        });
    };
    const onCropComplete = async (croppedArea, croppedAreaPixels) => {
        if (originalImage) {
            // Ensure originalImage is passed as an Object URL for cropping
            // const imageUrl = URL.createObjectURL(originalImage);
            const croppedImg = await getCroppedImg(originalImage, croppedAreaPixels);
            setCroppedImage(croppedImg); // Set the cropped image
        }
    };


    const handleCropSave = (fieldId) => {
        if (croppedImage) {
            const croppedFile = blobToFile(croppedImage, `cropped-image-${Date.now()}.jpeg`);
            formik.setFieldValue(fieldId, croppedFile); // Update Formik with the cropped file
            setImagePreview(URL.createObjectURL(croppedFile)); // Update preview

            setIsCroppedImage(true);
            setCropDialogOpen(false); // Close the dialog
        }
    };

    const handleImageChange = (event, fieldId) => {
        const file = event.target.files[0];
        if (file) {
            const isValidImage = allowedImageTypes.includes(file.type);
            if (isValidImage) {
                const imageUrl = URL.createObjectURL(file);
                setOriginalImage(imageUrl); // Always set the original image
                setImagePreview(imageUrl); // Update preview for UI
                setIsImageSelected(true);
                setIsCroppedImage(false);

                formik.setFieldValue(fieldId, file); // Set original file to Formik
            } else {
                resetImageState(fieldId);
            }
        } else {
            resetImageState(fieldId);
        }
    };
    const resetImageState = (fieldId) => {
        setOriginalImage(null);
        setImagePreview(null);
        setIsImageSelected(false);
        setIsCroppedImage(false);
        formik.setFieldValue(fieldId, null);
    }


    const handleVideoChange = (event, fieldId) => {
        const file = event.target.files[0];
        if (file) {
            formik.setFieldValue(fieldId, file);
            setVideoPreview(URL.createObjectURL(file));
        } else {
            formik.setFieldValue(fieldId, null);
            setVideoPreview(null);
        }
    };



    const handleCropCancel = () => {
        if (isImageSelected && !isCroppedImage) {
            setCropDialogOpen(false)
            return
        }

        setCropDialogOpen(false)
        // setImagePreview(null);
        // setOriginalImage(null)
        setIsCroppedImage(false)


    }


    return (
        <Drawer
            sx={{
                ml: open ? 3 : 0,
                flexShrink: 0,
                zIndex: 1200,
                overflowX: 'visible',
                width: { xs: 320, md: 450 },
                '& .MuiDrawer-paper': {
                    height: '100vh',
                    width: { xs: 320, md: 450 },
                    position: 'fixed',
                    border: 'none',
                    borderRadius: '0px',
                },
            }}
            variant="temporary"
            anchor="right"
            open={open}
            ModalProps={{ keepMounted: true }}
            onClose={() => {
                formik.resetForm();
                setImagePreview(null)
                setOriginalImage(null)
                setVideoPreview(null)
                handleDrawerClose()
                setCroppedImage(null)
            }}
        >
            {open && (
                <Box sx={{ p: 3, pt: 1 }}>
                    <form onSubmit={formik.handleSubmit} noValidate={true}>
                        <Grid container spacing={3}>

                            {/* Title and Close Button */}
                            <Grid item xs={12} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="h4">{title}</Typography>
                                <IconButton onClick={() => {
                                    handleDrawerClose()
                                    formik.resetForm();
                                    setImagePreview(null)
                                    setOriginalImage(null)
                                    setVideoPreview(null)

                                }} aria-label="close">
                                    <CloseIcon />
                                </IconButton>
                            </Grid>


                            {fields.map((field) => {
                                switch (field.type) {
                                    case 'text':
                                        return (
                                            <Grid item xs={12} key={field.id}>
                                                <Typography variant="h5" gutterBottom sx={{ ml: 0.5, mb: 1.5 }}>
                                                    {field.label}
                                                    {field.required &&
                                                        <span style={{ color: "red" }}>*</span>}
                                                </Typography>
                                                <TextField
                                                    multiline={field.isMulti || false}
                                                    rows={field.isMulti ? field.rows : undefined}
                                                    fullWidth
                                                    label={field.label}
                                                    name={field.id}
                                                    value={formik.values[field.id]}
                                                    onChange={formik.handleChange}
                                                    onBlur={formik.handleBlur}
                                                // error={formik.touched[field.id] && Boolean(formik.errors[field.id])}
                                                // helperText={formik.touched[field.id] && formik.errors[field.id]}
                                                />
                                                {formik.touched[field.id] && formik.errors[field.id] && (
                                                    <FormHelperText error>
                                                        {formik.errors[field.id]}
                                                    </FormHelperText>
                                                )}
                                            </Grid>
                                        );
                                    case 'image':
                                        return (
                                            <Grid item xs={12} key={field.id}>
                                                <Typography variant="h5" gutterBottom sx={{ mb: 1.5 }}>
                                                    {field.label}
                                                    {field.required &&
                                                        <span style={{ color: "red" }}>*</span>}
                                                </Typography>
                                                <TextField
                                                    accept="image/*"
                                                    type="file"
                                                    onChange={(e) => handleImageChange(e, field.id)}
                                                    fullWidth
                                                    id={`upload-${field.id}`}
                                                    inputRef={fileInputRef}
                                                />
                                                <Grid item lg={6} sx={{ mt: 1 }}>
                                                    {imagePreview && (
                                                        <>
                                                            <Grid
                                                                sx={{
                                                                    position: 'relative',
                                                                    display: 'inline-block',
                                                                    width: 250,
                                                                    height: 200,
                                                                    overflow: 'hidden',
                                                                    borderRadius: 4,
                                                                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                                                                    mb: 2,
                                                                    display: 'flex',
                                                                    flexDirection: 'column',
                                                                    alignItems: 'center',
                                                                }}>
                                                                <img
                                                                    src={imagePreview}
                                                                    alt="Preview"
                                                                    style={{
                                                                        width: '100%',
                                                                        height: '100%',
                                                                        objectFit: 'contain',
                                                                    }}
                                                                />
                                                                <IconButton
                                                                    onClick={() => {
                                                                        setImagePreview(null);
                                                                        setOriginalImage(null)
                                                                        setIsImageSelected(false);
                                                                        formik.setFieldValue(field.id, null)
                                                                        if (fileInputRef.current) {
                                                                            fileInputRef.current.value = null;
                                                                        }
                                                                    }}
                                                                    size="small"
                                                                    sx={{
                                                                        position: 'absolute',
                                                                        top: 8,
                                                                        right: 8,
                                                                        backgroundColor: 'red', // Red background
                                                                        color: 'white', // White icon
                                                                        '&:hover': {
                                                                            backgroundColor: 'darkred', // Darker red when hovered
                                                                        },
                                                                    }}
                                                                >
                                                                    <CloseIcon fontSize="small" />
                                                                </IconButton>
                                                            </Grid>
                                                            {enableImageCropping && <Button
                                                                variant="contained"
                                                                color="primary"
                                                                onClick={() => setCropDialogOpen(true)}
                                                                size="small"
                                                            >
                                                                Crop Image
                                                            </Button>}
                                                        </>
                                                    )}
                                                </Grid>


                                                {field.note && (
                                                    <FormHelperText style={{ marginTop: '8px' }}>
                                                        {field.note}
                                                    </FormHelperText>
                                                )}

                                                {/* Show image error from Formik */}
                                                {formik.touched[field.id] && formik.errors[field.id] && (
                                                    <FormHelperText error>
                                                        {formik.errors[field.id]}
                                                    </FormHelperText>
                                                )}
                                            </Grid>
                                        );
                                    case 'video':
                                        return (
                                            <Grid item xs={12} key={field.id}>
                                                <Typography variant="h5" gutterBottom sx={{ mb: 1.5 }}>
                                                    {field.label}
                                                    {field.required && <span style={{ color: "red" }}>*</span>}
                                                </Typography>
                                                <TextField
                                                    accept="video/*"
                                                    type="file"
                                                    onChange={(e) => handleVideoChange(e, field.id)}
                                                    fullWidth
                                                    id={`upload-${field.id}`}
                                                />
                                                {videoPreview && !formik.errors[field.id] && (
                                                    <Box mt={2}>
                                                        <video
                                                            src={videoPreview}
                                                            controls
                                                            style={{ maxWidth: '200px', borderRadius: '8px' }}
                                                        />
                                                    </Box>
                                                )}
                                                {field.note && (
                                                    <FormHelperText style={{ marginTop: '8px' }}>
                                                        {field.note}
                                                    </FormHelperText>
                                                )}
                                                {formik.touched[field.id] && formik.errors[field.id] && (
                                                    <FormHelperText error>
                                                        {formik.errors[field.id]}
                                                    </FormHelperText>
                                                )}
                                            </Grid>
                                        );
                                    case 'dropdown':
                                        return (
                                            <Grid item xs={12} key={field.id}>
                                                <Typography variant="h5" gutterBottom sx={{ ml: 0.5, mb: 1.5 }} >
                                                    {field.label}
                                                    {field.required && <span style={{ color: "red" }}>*</span>}
                                                </Typography>
                                                <FormControl fullWidth>
                                                    <InputLabel id={`${field.id}-label`}>{field.label}</InputLabel>
                                                    <Select
                                                        labelId={`${field.id}-label`}
                                                        id={field.id}
                                                        label={field.label}
                                                        name={field.id}
                                                        value={formik.values[field.id] || ""}
                                                        onChange={formik.handleChange}
                                                        onBlur={formik.handleBlur}
                                                        error={formik.touched[field.id] && Boolean(formik.errors[field.id])}
                                                    >
                                                        {field.options.map((option) => (
                                                            <MenuItem key={option.value} value={option.value}>
                                                                {option.label}
                                                            </MenuItem>
                                                        ))}

                                                    </Select>
                                                    {formik.touched[field.id] && formik.errors[field.id] && (
                                                        <FormHelperText error>
                                                            {formik.errors[field.id]}
                                                        </FormHelperText>
                                                    )}
                                                </FormControl>
                                            </Grid>
                                        );

                                    default:
                                        return null;
                                }
                            })}




                            {/* Submit Button */}
                            <Grid item xs={12}>

                                <Button
                                    disableElevation
                                    fullWidth
                                    size="medium"
                                    type="submit"
                                    variant="contained"
                                    color="primary"
                                    disabled={buttonLoading}
                                >
                                    {buttonLoading ? (
                                        <CircularProgress size={24} color="inherit" />
                                    ) : (
                                        mode === "edit" ? 'Update' : 'Submit'
                                    )}
                                </Button>

                            </Grid>
                        </Grid>
                    </form>
                </Box>
            )}
            {/* Image Crop Dialog */}
            <Dialog
                open={cropDialogOpen}
                onClose={() => setCropDialogOpen(false)}
                maxWidth={false}
                sx={{
                    '& .MuiDialog-paper': {
                        width: '50vw',
                        height: '50vh',
                        padding: 0,
                    },
                }}
            >
                <DialogContent
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        padding: 0,
                        overflow: 'hidden',
                    }}>
                    <Cropper
                        image={originalImage}
                        crop={cropConfig.crop}
                        zoom={cropConfig.zoom}
                        aspect={cropConfig.aspect}
                        // aspect={null} 
                        cropShape="rect"
                        onCropChange={(crop) => setCropConfig({ ...cropConfig, crop })}
                        onZoomChange={(zoom) => setCropConfig({ ...cropConfig, zoom })}
                        onCropComplete={onCropComplete}
                        style={{
                            containerStyle: {
                                width: '100%',
                                height: '85%',
                                backgroundColor: '#fff',
                            },
                            mediaStyle: {
                                maxWidth: '100%',
                                maxHeight: '100%',
                                objectFit: 'contain',
                            },
                        }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCropCancel}>Cancel</Button>
                    <Button onClick={() => handleCropSave(fields.find(f => f.type === 'image').id)}>Save</Button>
                </DialogActions>
            </Dialog>
        </Drawer>

    );
}
// PropTypes validation for props
TemporaryDrawer.propTypes = {
    enableImageCropping: PropTypes.bool,
    open: PropTypes.bool.isRequired,
    handleDrawerClose: PropTypes.func.isRequired,
    title: PropTypes.string.isRequired,
    fields: PropTypes.array.isRequired,
    validationSchema: PropTypes.object.isRequired,
    apiAction: PropTypes.func.isRequired,
    mode: PropTypes.string.isRequired,
    initialData: PropTypes.object.isRequired,
    ServiceId: PropTypes.string.isRequired,
    callMe: PropTypes.func.isRequired,
    goBack: PropTypes.func.isRequired,
    isFormData: PropTypes.bool.isRequired,
    allowedImageTypes: PropTypes.arrayOf(PropTypes.string),
    isSlug: PropTypes.bool,

};

TemporaryDrawer.defaultProps = {
    allowedImageTypes: ["image/jpeg", "image/jpg", "image/png", "image/svg+xml", "image/gif"],
    enableImageCropping: false,
    isSlug: false
};

export default TemporaryDrawer