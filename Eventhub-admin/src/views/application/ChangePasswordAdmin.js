import { useState } from "react";

// MUI imports
import {
  Button,
  InputLabel,
  FormControl,
  OutlinedInput,
  InputAdornment,
  IconButton,
  Typography,
  CircularProgress,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import SaveIcon from '@mui/icons-material/Save';

// Project import
import { useDispatch } from "store";
import { openSnackbar } from "store/slices/snackbar";
import { changeUserPassword } from "store/slices/userLoginAction";
import useBeforeUnloadEvent from "hooks/useBeforeUnloadEvent";

// Third Party
import { connect } from "react-redux";
import { useFormik, Formik } from "formik";
import * as Yup from 'yup'

const ChangeAdminPassword = (props) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { changeUserPassword } = props;
  const regEx = /^([A-z0-9!@#$%^&*().,<>{}[\]<>?_=+\-|;:'"\/])*[^\s]\1*$/;
  const [showPassword, setShowPassword] = useState(false);
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const [disabledButton, setDisabledButton] = useState(false);
  const [unsavedChanges, setUnsavedChanges] = useState(false);

  const initialValues = {
    old_password: "",
    new_password: "",
    confirm_password: "",
  };

  // const validate = (values) => {
  //   let errors = {};

  //   var regEx = /^([A-z0-9!@#$%^&*().,<>{}[\]<>?_=+\-|;:\'\"\/])*[^\s]\1*$/;

  //   // Validate old password
  //   if (!values.old_password) {
  //     errors.old_password = "Current password is required";
  //   } else if (regEx.test(values.old_password) === false) {
  //     errors.old_password = "Space is not allowed";
  //   } else if (values.old_password.length < 6) {
  //     errors.old_password = "Current password must be at least 6 characters long";
  //   } else if (values.old_password.length > 25) {
  //     errors.old_password = "Current password field must be less than 25 characters";
  //   }

  //   // Validate new password
  //   if (!values.new_password.trim()) {
  //     errors.new_password = "New Password is required";
  //   } else if (values.new_password.length < 6) {
  //     errors.new_password = "New Password must be at least 6 characters long";
  //   } else if (values.new_password.length > 25) {
  //     errors.new_password = "New password field must be less than 25 characters";
  //   } else if (values.new_password === values.old_password) {
  //     errors.new_password = "New password should not match with current password";
  //   } else if (regEx.test(values.new_password) === false) {
  //     errors.new_password = "Space is not allowed";
  //   }

  //   // Validate confirm password
  //   if (!values.confirm_password.trim()) {
  //     errors.confirm_password = "Confirm Password is required";
  //   } else if (regEx.test(values.confirm_password) === false) {
  //     errors.confirm_password = "Space is not allowed";
  //   } else if (values.confirm_password.length < 6) {
  //     errors.confirm_password = "Confirm Password must be at least 6 characters long";
  //   } else if (values.confirm_password.length > 25) {
  //     errors.confirm_password = "Confirm password field must be less than 25 characters";
  //   } else if (values.new_password.trim() !== values.confirm_password.trim()) {
  //     errors.confirm_password = "Confirm password should be the same as new password";
  //   }

  //   return errors;
  // };
  const validationSchema = Yup.object().shape({
    old_password: Yup.string()
      .required("Current password is required")
      .matches(regEx, "Space is not allowed")
      .min(6, "Current password must be at least 6 characters long")
      .max(25, "Current password field must be less than 25 characters"),
    
    new_password: Yup.string()
      .required("New Password is required")
      .matches(regEx, "Space is not allowed")
      .min(6, "New Password must be at least 6 characters long")
      .max(25, "New password field must be less than 25 characters")
      .notOneOf([Yup.ref('old_password')], "New password should not match with current password"),
    
    confirm_password: Yup.string()
      .required("Confirm Password is required")
      .matches(regEx, "Space is not allowed")
      .min(6, "Confirm Password must be at least 6 characters long")
      .max(25, "Confirm password field must be less than 25 characters")
      .test('passwords-match', 'Confirm password should be the same as new password', function(value) {
        const { new_password } = this.parent; // Access the new_password value
        return new_password === value; // Check if they match
      }),
  });
  const onSubmit = (values, { resetForm }) => {
    // console.log("values", values);
    let newData = {
      old_password: values.old_password,
      new_password: values.confirm_password,

    };
    setDisabledButton(true);
    setUnsavedChanges(true);

    changeUserPassword(newData).then((res) => {
      resetForm();
      setDisabledButton(false);
      setUnsavedChanges(false);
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
    }).catch((err) => {
      setDisabledButton(false);
      setUnsavedChanges(false);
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
    validationSchema,
    onSubmit,
    validateOnChange: true, // Validate on change
    validateOnBlur: true,
  });

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  // Use the custom hook with the unsavedChanges state
  useBeforeUnloadEvent(unsavedChanges);
  return (
    <>
      <Formik>
        <form noValidate onSubmit={formik.handleSubmit}>
          <FormControl
            fullWidth
            error={Boolean(formik.touched.old_password && formik.errors.old_password)}
            sx={{ ...theme.typography.customInput }}
            color="primary"
          >
            <InputLabel htmlFor="outlined-adornment-password-login">
              Current Password <span style={{ color: "red" }}>*</span>
            </InputLabel>
            <OutlinedInput
              id="outlined-adornment-password-login"
              autoComplete="current-password"
              type={showOldPassword ? "text" : "password"}
              name="old_password"
              label="Current Password *"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.old_password}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={() => setShowOldPassword(!showOldPassword)}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                    size="large"
                  >
                    {showOldPassword ? <Visibility /> : <VisibilityOff />}
                  </IconButton>
                </InputAdornment>
              }
            />
            {formik.touched.old_password && formik.errors.old_password && (
              <Typography
                color="error"
                variant="caption"
                id="standard-weight-helper-text-password-login"
              >
                {formik.errors.old_password}
              </Typography>
            )}
          </FormControl>

          <FormControl
            fullWidth
            error={Boolean(
              formik.touched.new_password && formik.errors.new_password
            )}
            sx={{ ...theme.typography.customInput }}
            color="primary"
          >
            <InputLabel htmlFor="outlined-adornment-password-login">
              New Password <span style={{ color: "red" }}>*</span>
            </InputLabel>
            <OutlinedInput
              id="outlined-adornment-password-login"
              autoComplete="new-password"
              type={showNewPassword ? "text" : "password"}
              name="new_password"
              label="New Password *"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.new_password}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                    size="large"
                  >
                    {showNewPassword ? <Visibility /> : <VisibilityOff />}
                  </IconButton>
                </InputAdornment>
              }
            />
            {formik.touched.new_password && formik.errors.new_password && (
              <Typography
                color="error"
                variant="caption"
                id="standard-weight-helper-text-password-login"
              >
                {formik.errors.new_password}
              </Typography>
            )}
          </FormControl>

          <FormControl
            fullWidth
            error={Boolean(
              formik.touched.confirm_password && formik.errors.confirm_password
            )}
            sx={{ ...theme.typography.customInput }}
            color="primary"
          >
            <InputLabel htmlFor="outlined-adornment-password-login">
              Confirm Password <span style={{ color: "red" }}>*</span>
            </InputLabel>
            <OutlinedInput
              id="outlined-adornment-password-login"
              autoComplete="new-password"
              type={showPassword ? "text" : "password"}
              name="confirm_password"
              label="Confirm Password *"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              // Ensure to mark the field as touched
              value={formik.values.confirm_password}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                    size="large"
                  >
                    {showPassword ? <Visibility /> : <VisibilityOff />}
                  </IconButton>
                </InputAdornment>
              }
            />
            {formik.touched.confirm_password &&
              formik.errors.confirm_password && (
                <Typography
                  color="error"
                  variant="caption"
                  id="standard-weight-helper-text-password-login"
                >
                  {formik.errors.confirm_password}
                </Typography>
              )}
          </FormControl>

          <Button
            startIcon={<SaveIcon />}
            size="small"
            type="submit"
            variant="contained"
            color="secondary"
            sx={{
              minWidth: "100px",
              fontSize: "13px",
              mt: 2
            }}
            disabled={disabledButton}
          >
            {disabledButton ? (
              <CircularProgress
                variant="indeterminate"
                sx={{ color: "#fff" }}
                size={24}
              />
            ) : (
              "Save"
            )}
          </Button>
        </form>
      </Formik>
    </>
  );
};

export default connect(null, {
  changeUserPassword,
})(ChangeAdminPassword);
