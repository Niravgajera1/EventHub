import { Fragment, useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// material-ui
import { useTheme } from "@mui/material/styles";
import { Button, Grid, Typography, useMediaQuery, CircularProgress, Box, Card, Stack, } from "@mui/material";

// project imports
import AuthWrapper1 from "../AuthWrapper1";
import AnimateButton from "ui-component/extended/AnimateButton";
import { openSnackbar } from "store/slices/snackbar";
import { checkRequiredValidationWithOTPMinMax } from "Helpers/Validation";
import { SendCodeMailToAdmin, VerifyLoginOtp, loadUser } from "store/slices/userLoginAction";
import useBeforeUnloadEvent from "hooks/useBeforeUnloadEvent";

// assets
import EmailOtp from "assets/images/email-otp.svg";

// third party
import { connect, useDispatch } from "react-redux";
import OtpInput from "react-otp-input-rc-17";
import { DASHBOARD_PATH } from "config";

const LoginCodeVerification = (props) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  // console.log("🚀 ~ LoginCodeVerification ~ location:", location)

  const matchDownSM = useMediaQuery(theme.breakpoints.down("md"));

  const { SendCodeMailToAdmin, VerifyLoginOtp } = props;

  const otpSubmitFormRef = useRef(null);
  const autoOtpSentRef = useRef(false);
  const otpInputRef = useRef(null); // Ref for OTP input

  const [otp, setOtp] = useState();
  const [seconds, setSeconds] = useState(30);
  const [error_OTP, setErrorOTP] = useState("");

  const [loading, setLoading] = useState(false);
  const [unsavedChanges, setUnsavedChanges] = useState(false);

  useEffect(() => {
    if (location.state === null) {
      navigate("/login");
    } else if (location.state && location?.state?.email === "") {
      navigate("/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      }
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [seconds]);

  useEffect(() => {
    if (otp?.length === 6 && otpSubmitFormRef.current && !autoOtpSentRef.current) {
      autoOtpSentRef.current = true;
      otpSubmitFormRef.current?.dispatchEvent(
        new Event("submit", { cancelable: true, bubbles: true })
      );
    }
  }, [otp]);

  const [verifyToken, setVerifyToken] = useState(location?.state?.token);

  const handleVerify = (e) => {
    e.preventDefault();

    let errOtp = null;
    let validationFlag = true;
    errOtp = checkRequiredValidationWithOTPMinMax(otp ? otp : "", "OTP", 6);

    if (errOtp) {
      validationFlag = false;
      setErrorOTP(errOtp);
    } else {
      validationFlag = true;
      setErrorOTP("");
      setLoading(true);
      setUnsavedChanges(true)
    }

    if (validationFlag) {

      const verifyData = {
        email: location?.state?.email,
        otp: otp,
        token: verifyToken,
      };

      VerifyLoginOtp(verifyData).then((res) => {
        setVerifyToken("");
        setLoading(false);
        setUnsavedChanges(false)
        navigate(DASHBOARD_PATH, { replace: true });
      }).catch((err) => {
        console.log("VerifyLoginOtp ~ err:", err);
        setLoading(false);
        setUnsavedChanges(false)
        setOtp();
        otpInputRef.current.focusInput(0);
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
    }
  };

  const HandleResendOtp = (e, resend) => {
    if (resend) {
      const ResendLoginOtpObject = {
        email: location?.state?.email,
        resend: 2, // 1= send  //2 resend
      };

      SendCodeMailToAdmin(ResendLoginOtpObject).then((res) => {
        // console.log("🚀 ~ SendCodeMailToAdmin ~ res:", res)
        setSeconds(30);
        setVerifyToken(res.data.token);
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
        console.log("err:", err);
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
    }
  };

  const SubmitForm = (otpNumber) => {
    autoOtpSentRef.current = false;
    setOtp(otpNumber);
  };

  useBeforeUnloadEvent(unsavedChanges);
  return (
    <Fragment>
      <AuthWrapper1>
        <Grid
          container
          direction="column"
          justifyContent="flex-end"
          sx={{ minHeight: "100vh" }}
        >
          <Grid item xs={12}>
            <Grid
              container
              justifyContent="center"
              alignItems="center"
              sx={{ minHeight: "calc(100vh - 68px)" }}
            >
              <Grid item sx={{ m: { xs: 1, sm: 3 }, mb: 0 }}>
                <Card
                  sx={{
                    color: "rgb(97, 97, 97)",
                    maxWidth: { xs: 400, lg: 487 },
                    margin: { xs: 2.5, md: 3 },
                    marginTop: "0 !important",
                    marginBottom: "0 !important",
                    "& > *": {
                      flexGrow: 1,
                      flexBasis: "50%",
                    },
                  }}
                >
                  <Box sx={{ p: { xs: 2, sm: 3, xl: 4 } }}>
                    <Grid
                      container
                      spacing={2}
                      alignItems="center"
                      justifyContent="center"
                    >
                      {/* Graphic Img */}
                      <Grid item>
                        <img src={EmailOtp} alt="Mobile Otp Img" width="auto" height={"70px"} />
                      </Grid>

                      {/* Text */}
                      <Grid item xs={12}>
                        <Grid
                          container
                          direction={matchDownSM ? "column-reverse" : "row"}
                          alignItems="center"
                          justifyContent="center"
                        >
                          <Grid item xs={12}>
                            <Typography color={theme.palette.secondary.main} gutterBottom variant={"h3"} sx={{ textAlign: "center" }}>
                              Two-Factor Authentication
                            </Typography>
                          </Grid>
                          <Grid item xs={12}>
                            <Typography color={"#9e9e9e"} gutterBottom variant={"h4"} sx={{ textAlign: "center", fontWeight: 400 }}>
                              A verification code has been sent to your email.
                            </Typography>
                          </Grid>
                          <Grid item xs={12}>
                            <Typography gutterBottom variant={"subtitle1"} sx={{ textAlign: "center" }}>
                              Enter Verification Code
                            </Typography>
                          </Grid>
                        </Grid>
                      </Grid>

                      {/* Otp input field */}
                      <Grid item xs={12}>
                        <Grid container spacing={2}>
                          <form onSubmit={handleVerify} ref={otpSubmitFormRef}>
                            <Grid
                              item
                              xs={12}
                              style={{ paddingLeft: "24px", paddingTop: "8px" }}
                            >
                              <OtpInput
                                ref={otpInputRef}
                                value={otp}
                                onChange={(otpNumber) => SubmitForm(otpNumber)}
                                numInputs={6}
                                containerStyle={{
                                  justifyContent: "space-between",
                                }}
                                shouldAutoFocus={true}
                                inputStyle={{
                                  width: "100%",
                                  height: "85%",
                                  margin: "8px",
                                  padding: "10px",
                                  border: `2px solid ${theme.palette.primary.light}`,
                                  borderRadius: 4,
                                  ":hover": {
                                    borderColor: theme.palette.primary.main,
                                  },
                                }}
                                focusStyle={{
                                  outline: "none",
                                  border: `2px solid ${theme.palette.primary.main}`,
                                }}
                                isInputNum={true}
                              />
                              {error_OTP && (
                                <Grid item xs={12} style={{ paddingTop: 0, paddingLeft: "12px" }}>
                                  <Typography color="error" variant="caption">
                                    {error_OTP}
                                  </Typography>
                                </Grid>
                              )}
                            </Grid>

                            <Grid item xs={12} style={{ paddingLeft: "24px", textAlign: "center", }}>
                              {seconds > 0 && (
                                <p>
                                  You can resend code after {seconds < 10 ? `0${seconds}` : seconds}{" "}Seconds
                                </p>
                              )}
                            </Grid>

                            <Grid item xs={12} style={{ paddingLeft: "24px", paddingTop: seconds === 0 ? "8px" : "0px", }}>
                              <Stack direction="row" justifyContent="center" alignItems="baseline">
                                <Typography
                                  variant="subtitle1"
                                  component={"span"}
                                  color={theme.palette.secondary.main}
                                  sx={{
                                    minWidth: 85,
                                    ml: 2,
                                    textDecoration: "none",
                                    fontSize: "16px",
                                    fontWeight: 600,
                                    cursor: seconds === 0 ? "pointer" : "not-allowed !important",
                                  }}
                                  onClick={(e) => {
                                    if (seconds === 0) {
                                      setOtp("");
                                      HandleResendOtp(e, true);
                                    }
                                  }}
                                >
                                  <span style={{ fontSize: "15px", fontWeight: 500, }}>Don't receive the code?</span>{" "}Resend Code
                                </Typography>
                              </Stack>
                            </Grid>

                            <Grid item xs={12} style={{ paddingLeft: "24px", paddingTop: "24px", }}>
                              <AnimateButton>
                                <Button
                                  disabled={loading}
                                  fullWidth
                                  size="large"
                                  type="submit"
                                  variant="contained"
                                  color="secondary"
                                  sx={{
                                    border: "0px",
                                    borderRadius: "10px",
                                    padding: "5px 20px",
                                    fontSize: "14px",
                                  }}
                                >
                                  {loading === true ? (<CircularProgress sx={{ color: "#fff" }} variant="indeterminate" size={26} />) : ("Verify OTP")}
                                </Button>
                              </AnimateButton>
                            </Grid>
                          </form>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Box>
                </Card>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </AuthWrapper1>
    </Fragment>
  );
};

export default connect(null, {
  SendCodeMailToAdmin,
  VerifyLoginOtp,
  loadUser,
})(LoginCodeVerification);
