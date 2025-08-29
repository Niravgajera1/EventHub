import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Button, TextField, Grid, Box, FormHelperText, Typography } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import { Description } from '@mui/icons-material';
import { useParams } from 'react-router-dom';


const DynamicForm = ({ title, fields, validationSchema, apiAction, addParam,paramId }) => {

    const [imagePreview, setImagePreview] = useState(null);
    
        const { sectionId } = useParams();
    

    // Formik setup
    const formik = useFormik({
        initialValues: fields.reduce((acc, field) => {
            acc[field.id] = field.type === 'image' ? null : ''; 
            return acc;
        }, {}),
        validationSchema: validationSchema,
        onSubmit: (values) => {

            const formData = new FormData();

            for (const fieldId in values) {
                const value = values[fieldId];
                if (value) {
                    if (value instanceof File) {
                        formData.append(fieldId, value);
                    } else {
                        formData.append(fieldId, value); 
                    }
                }
            }
            if (paramId) {
                formData.append('parent', paramId);
            }
            // for (let pair of formData.entries()) {
            //     console.log(pair[0], pair[1]);
            // }

            apiAction(formData)
        },
    });



    // Image upload handler
    const handleImageChange = (event, fieldId) => {
        const file = event.target.files[0];
        if (file) {
            formik.setFieldValue(fieldId, file);
            setImagePreview(URL.createObjectURL(file));

        } else {
            formik.setFieldValue(fieldId, null);
            setImagePreview(null);
        }
    };


    return (
        <MainCard
            content={false}
            title={
                <Typography
                    sx={{ color: '#212121', fontSize: '14px', fontWeight: 600 }}
                    variant="h5"
                >
                    {title}
                </Typography>
            }
        >
            <form onSubmit={formik.handleSubmit} style={{ padding: '16px' }}>
                <Grid container spacing={2}>
                    {fields.map((field) => {
                        switch (field.type) {
                            case 'text':
                                return (
                                    <Grid item xs={6} key={field.id}>
                                        <Typography variant="h5" gutterBottom sx={{ ml: 0.5 }}>
                                            {field.label}
                                            {field.required &&
                                                <span style={{ color: "red" }}>*</span>}
                                        </Typography>
                                        <TextField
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
                                    <Grid item xs={6} key={field.id}>
                                        <Typography variant="h5" gutterBottom>
                                            Upload Image
                                            <span style={{ color: "red" }}>*</span>
                                        </Typography>
                                        <TextField
                                            accept="image/*"
                                            type="file"
                                            onChange={(e) => handleImageChange(e, field.id)}
                                            fullWidth
                                            id={`upload-${field.id}`}
                                        />

                                        {imagePreview && !formik.errors.image && (
                                            <Box mt={2}>
                                                <img
                                                    src={imagePreview}
                                                    alt="Preview"
                                                    style={{
                                                        maxWidth: '100px',
                                                        maxHeight: '100px',
                                                        borderRadius: '8px',
                                                    }}
                                                />
                                            </Box>
                                        )}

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
                            default:
                                return null;
                        }
                    })}

                    <Grid item xs={12}>
                        <Button variant="contained" color="primary" type="submit">
                            Submit
                        </Button>
                    </Grid>
                </Grid>
            </form>
        </MainCard>
    );
};

export default DynamicForm;
