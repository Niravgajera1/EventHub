import { useEffect, useState } from "react";

// material-ui
import {
  Button,
  Typography,
  TextField,
  Grid,
  CircularProgress,
  FormControl,
} from "@mui/material";
import SaveIcon from '@mui/icons-material/Save';

// Project import
import { openSnackbar } from "store/slices/snackbar";
import { updateUserProfileData, loadUser } from "store/slices/userLoginAction";
import PreviewImage from "Helpers/PreviewPic";

// Third Party
import { connect, useSelector, useDispatch } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";

const UpdateProfile = (props) => {
  const dispatch = useDispatch();

  const { updateUserProfileData, loadUser } = props;

  const [loader, setLoader] = useState(false);
  const [disabledButton, setDisabledButton] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    loadUser();
  }, []);

  const auth = useSelector((state) => state.auth);
  const { admin } = auth;

  useEffect(() => {
    setImagePreview(admin?.profile_pic);
  }, [admin?.profile_pic]);

  const initialValues = {
    name: admin?.name || "",
    email: admin?.email || "",
    profile_pic: null,
  };

  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .trim()
      .required('Name is required')
      .min(3, 'Minimum 3 characters required')
      .matches(/^[a-zA-Z\s]+$/, 'Name must only contain letters and spaces')
      .max(30, "Name cannot be more than 30 characters"),

    email: Yup.string()
      .required("Email is required")
      .email("Invalid email format"),
    profile_pic: Yup.mixed()
      .nullable()
      .test(
        "FILE_SIZE",
        "Maximum 10 MB file size allowed",
        (value) => !value || (value && value.size <= 1024 * 1024 * 10)
      )
      .test(
        "FILE_FORMAT",
        "Only jpg, jpeg, svg, gif, png type allowed",
        (value) => !value || (value && ["image/jpg", "image/jpeg", "image/png", "image/gif", "image/svg", "image/svg+xml", "image/JPG", "image/JPEG", "image/PNG", "image/GIF", "image/SVG", "image/SVG+XML"].includes(value.type))
      ),
  });

  const onSubmit = (values) => {
    setLoader(true);

    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("email", values.email);

    if (values.profile_pic) {
      formData.append("profile_pic", values.profile_pic);
    } else {
      formData.append("profile_pic", imagePreview);
    }
    setDisabledButton(true);

    updateUserProfileData(formData)
      .then((res) => {
        setLoader(false);
        setDisabledButton(false);
        loadUser();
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
      })
      .catch((err) => {
        setDisabledButton(false);
        setLoader(false);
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
      });
  };

  const formik = useFormik({
    initialValues,
    onSubmit,
    validationSchema,
    enableReinitialize: true,
    validateOnChange: true,
    validateOnBlur: true,
  });

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        formik.handleSubmit(e);
      }}
      id="quickmart-admin-update-form"
    >
      <FormControl fullWidth>
        <Grid container spacing={2}>

          <Grid item xs={12} sm={6}>
            <Typography variant="h5" gutterBottom>
              Name<span style={{ color: "red" }}>*</span>
            </Typography>
            <TextField
              type="text"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              placeholder="Name"
              error={formik.touched.name && Boolean(formik.errors.name)}
              fullWidth
            />
            {formik.touched.name && formik.errors.name && (
              <Typography component="p" variant="caption" sx={{ color: "red" }}>
                {formik.errors.name}
              </Typography>
            )}
          </Grid>

          {/* Email */}
          <Grid item xs={12} sm={6}>
            <Typography variant="h5" gutterBottom>
              Email<span style={{ color: "red" }}>*</span>
            </Typography>
            <TextField
              type="email"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              placeholder="Email"
              error={formik.touched.email && Boolean(formik.errors.email)}
              fullWidth
            />
            {formik.touched.email && formik.errors.email && (
              <Typography component="p" variant="caption" sx={{ color: "red" }}>
                {formik.errors.email}
              </Typography>
            )}
          </Grid>

          {/* Profile Pic */}
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle1" sx={{ mt: 1, color: "#616161" }}>
              Profile Picture <span style={{ color: "red" }}>*</span>
            </Typography>
            <TextField
              fullWidth
              type="file"
              inputProps={{ accept: "image/*" }}
              sx={{ mt: 0.5 }}
              variant="outlined"
              onChange={(event) => {
                formik.setFieldValue("profile_pic", event.target.files[0]);
              }}
              error={
                formik.touched.profile_pic && Boolean(formik.errors.profile_pic)
              }
            />
            <Typography variant="body1" component="p" sx={{ mt: 0.5 }}>
              (Note: Only JPG, JPEG, PNG image types allowed)
            </Typography>
            {formik.touched.profile_pic && formik.errors.profile_pic && (
              <Typography component="p" variant="caption" sx={{ color: "red" }}>
                {formik.errors.profile_pic}
              </Typography>
            )}
            <Grid item lg={6} sx={{ mt: 1 }}>
              {formik.values.profile_pic ? (
                <Grid item xs={12}>
                  <PreviewImage file={formik.values.profile_pic} />
                </Grid>
              ) : imagePreview ? (
                <Grid>
                  <img
                    src={imagePreview}
                    alt="preview"
                    width="auto"
                    height="75px"
                  />
                </Grid>
              ) : null}
            </Grid>
          </Grid>
        </Grid>

        <Grid container justifyContent="start" sx={{ mt: 2 }}>
          <Button
            startIcon={<SaveIcon />}
            size="small"
            type="submit"
            variant="contained"
            color="secondary"
            sx={{
              minWidth: "100px",
              fontSize: "13px",
            }}
            disabled={disabledButton}
          >
            {loader ? (<CircularProgress variant="indeterminate" sx={{ color: "#fff" }} size={24} />) : ("Save")}
          </Button>
        </Grid>
      </FormControl>
    </form>
  );
};

export default connect(null, {
  updateUserProfileData,
  loadUser,
})(UpdateProfile);
