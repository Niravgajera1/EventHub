import React, { useState } from 'react';
import { useFormik } from 'formik';
import { TextField, Button, Dialog, DialogActions, DialogContent, DialogTitle, Box } from '@mui/material';
import ImageCropper from './ImageCropper';
import * as Yup from 'yup';

const AddFormPopup = ({ open, onClose }) => {
  const [imagePreview, setImagePreview] = useState(null);
  const [croppedImage, setCroppedImage] = useState(null);

  const [cropDialog, setCropDialog] = useState(false)


  const formik = useFormik({
    enableReinitialize: true,
    initialValues: { title: 'Existing Title', image: null },
    validationSchema: Yup.object().shape({
      title: Yup.string()
        .transform((value) => value.trim())
        .required('Title is required')
        .min(3, 'Minimum 3 characters required')
        .matches(/^[a-zA-Z\s]+$/, 'Only characters are allowed'),
      image: Yup.mixed()
        .required('Image is required')
        .test('fileFormat', 'Only JPEG, JPG, PNG, SVG, GIF formats are allowed', (file) =>
          ['image/jpeg', 'image/jpg', 'image/png', 'image/svg+xml', 'image/gif'].includes(file?.type)
        ),
    }),
    onSubmit: async (values) => {
      onClose()
      formik.resetForm();
      setImagePreview(false);
      setCroppedImage(false);
    },
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
      formik.setFieldValue('image', file);
      setCropDialog(true)

    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Add New Item</DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent>
          <Box>
            <TextField
              name="title"
              label="Title"
              fullWidth
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.title && Boolean(formik.errors.title)}
              helperText={formik.touched.title && formik.errors.title}
            />
          </Box>
          <Box mt={2}>
            <input type="file" accept="image/*" onChange={handleImageChange} />
            {formik.touched.image && formik.errors.image && <div>{formik.errors.image}</div>}
          </Box>
          {imagePreview && (
            <ImageCropper
              cropDialog={cropDialog}
              onClose={() => setCropDialog(false)}

              imageSrc={imagePreview}
              onCropComplete={(cropped) => setCroppedImage(cropped)}
            />
          )}{
            imagePreview && <Box mt={2}>
              <Button variant="outlined" onClick={() => setCropDialog(true)}>
                Crop Image
              </Button>
            </Box>
          }
          {croppedImage && <img src={croppedImage} alt="Cropped Preview" />}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => {
            setImagePreview(false);
            setCroppedImage(false);
            onClose()
          }}
            color="primary">
            Cancel
          </Button>
          <Button type="submit" variant="contained" color="primary">
            Add
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default AddFormPopup;
