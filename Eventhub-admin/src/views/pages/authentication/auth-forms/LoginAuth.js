import { useState } from "react";
import { useNavigate } from "react-router-dom";

// material-ui
import {
  Box,
  Button,
  FormControl,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Typography,
  CircularProgress,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

// project imports
import { setAlert, deleteAlert, deleteAllAlert, } from "store/slices/alertAction";
import { login, SendCodeMailToAdmin } from "store/slices/userLoginAction";
import Alert from "ui-component/Alert/Alert";
import AnimateButton from "ui-component/extended/AnimateButton";
import { DASHBOARD_PATH } from "config";
import { useDispatch } from "store";
import { openSnackbar } from "store/slices/snackbar";
import useBeforeUnloadEvent from "hooks/useBeforeUnloadEvent";

// assets
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

// third-aprty
import { connect } from "react-redux";
import { useFormik, Formik } from "formik";
import * as Yup from "yup";

// ============================|| REACT-NODE - LOGIN ||============================ //

const LoginAuth = (props) => {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const theme = useTheme();

  const [showPassword, setShowPassword] = useState(false);

  const [loader, setLoader] = useState("");

  const [unsavedChanges, setUnsavedChanges] = useState(false);

  const initialValues = {
    email: "",
    password: "",
  };

  const onSubmit = (values) => {

    setLoader(true);
    setUnsavedChanges(true);

    let newData = {
      email: values.email,
      password: values.password,
    };

    props.login(newData).then((res) => {

      if (res && res?.response?.data && res?.response?.status === 200) {
        navigate(DASHBOARD_PATH, { replace: true });
        setLoader(false);
        setUnsavedChanges(false);
      } else if (res && res?.response?.data && res?.response?.status === 307) {

        const sendmailobj = {
          email: values.email,
          resend: 1, // 1= send  //2 resend
        };

        props.SendCodeMailToAdmin(sendmailobj).then((res) => {
          // will get otp and token from res
          // console.log(" props.SendCodeMailToAdmin ~ res:", res);

          const verificationScreenData = {
            ...newData,
            token: res?.data?.token,
          };
          // console.log("props.SendCodeMailToAdmin ~ verificationScreenData:", verificationScreenData);
          navigate("/login-otp-verify", { replace: true, state: verificationScreenData, });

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
        }).catch((err) => {
          console.log("email send err :", err);
          setLoader(false);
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
      } else if (res?.response?.status >= 400 && res?.response?.status <= 500) {
        setLoader(false);
        setUnsavedChanges(false);
      };
    }).catch((err) => {
      setLoader(false);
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

  const validationSchema = Yup.object({
    email: Yup.string().trim().email("Must be a valid email").required("Email field is required"),
    password: Yup.string().trim().required("Password field is required").min(6, "Must be 6 characters"),
  });

  const formik = useFormik({
    initialValues,
    onSubmit,
    validationSchema,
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
      <Grid container direction="column" justifyContent="center" spacing={2}>

        <Grid item xs={12} sx={{ pt: "6px !important" }} container alignItems="center" justifyContent="center">
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle1">Log in to your account</Typography>
          </Box>
        </Grid>

        <Grid item xs={12} display="flex" justifyContent="center">
          <Alert />
        </Grid>
      </Grid>

      <Formik>
        <form noValidate onSubmit={formik.handleSubmit}>
          <FormControl
            fullWidth
            error={Boolean(formik.touched.email && formik.errors.email)}
            sx={{ ...theme.typography.customInput }}
          >
            <InputLabel htmlFor="outlined-adornment-email-login">
              Email Address
            </InputLabel>
            <OutlinedInput
              id="outlined-adornment-email-login"
              type="email"
              name="email"
              label="Email Address / Username"
              value={formik.values.email}
              onChange={formik.handleChange}
              error={formik.touched.email && Boolean(formik.errors.email)}
              onBlur={formik.handleBlur}
            />
            {formik.touched.email && formik.errors.email && (
              <Typography
                color="error"
                variant="caption"
                id="standard-weight-helper-text-password-login"
              >
                {formik.errors.email}
              </Typography>
            )}
          </FormControl>

          <FormControl
            fullWidth
            error={Boolean(formik.touched.password && formik.errors.password)}
            sx={{ ...theme.typography.customInput }}
          >
            <InputLabel htmlFor="outlined-adornment-password-login">
              Password
            </InputLabel>
            <OutlinedInput
              id="outlined-adornment-password-login"
              type={showPassword ? "text" : "password"}
              name="password"
              label="Password"
              onChange={formik.handleChange}
              value={formik.values.password}
              error={formik.touched.password && Boolean(formik.errors.password)}
              onBlur={formik.handleBlur}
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
            {formik.touched.password && formik.errors.password && (
              <Typography
                color="error"
                variant="caption"
                id="standard-weight-helper-text-password-login"
              >
                {formik.errors.password}
              </Typography>
            )}
          </FormControl>

          <Box sx={{ mt: 2 }}>
            <AnimateButton>
              <Button
                disabled={Boolean(loader)}
                fullWidth
                size="large"
                type="submit"
                variant="contained"
                color="secondary"
                sx={{
                  color: "#fff",
                  padding: "5px 20px",
                  fontSize: "16px",
                }}
              >
                {loader ? (<CircularProgress sx={{ color: "#fff" }} variant="indeterminate" size={26} />) : ("Login")}
              </Button>

            </AnimateButton>
          </Box>
        </form>
      </Formik>
    </>
  );
};

export default connect(null, {
  login,
  setAlert,
  deleteAlert,
  deleteAllAlert,
  SendCodeMailToAdmin,
})(LoginAuth);
