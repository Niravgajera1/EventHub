import { useEffect, useState } from "react";

// material-ui
import {
  Button,
  Typography,
  Grid,
  CircularProgress,
  Skeleton,
} from "@mui/material";
import ToggleOffOutlinedIcon from '@mui/icons-material/ToggleOffOutlined';
import ToggleOnOutlinedIcon from '@mui/icons-material/ToggleOnOutlined';

import { connect, useSelector, useDispatch } from "react-redux";
import { openSnackbar } from "store/slices/snackbar";
import { loadUser, Update2faStatus } from "store/slices/userLoginAction";

const TwoFactorAuth = (props) => {
  const dispatch = useDispatch();

  const { Update2faStatus, loadUser } = props;

  const auth = useSelector((state) => state.auth);
  const { admin } = auth;

  const [loader, setLoader] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setLoader(false);
    }, [1000]);
  }, []);

  const onChange2faClick = (e) => {
    e.preventDefault();
    setLoader(true);

    const newData = { status: admin?.two_factor_authentication === true ? false : true, };
    // console.log("newData", newData)

    Update2faStatus(newData)
      .then((res) => {
        // console.log("status change api res :", res)
        loadUser().then((res) => {
          setLoader(false);
        });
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
        setLoader(false);
        dispatch(
          openSnackbar({
            open: true,
            message: err?.resposne?.data?.message,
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

  return (
    <>
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <Typography sx={{ fontSize: "14px", fontWeight: 550 }}>
            Two-factor authentication
          </Typography>

          <Typography
            variant="h5"
            component={"h4"}
            sx={{ mt: 2, fontWeight: 500 }}
          >
            {admin && admin?.two_factor_authentication === false
              ? "Increase your account's security by enabling two-factor authentication (2FA)."
              : "2FA adds an additional layer of security to your account by requiring more than just email & password to login."}
          </Typography>

          <Typography variant="body1" component={"p"} sx={{ mt: 2, fontSize: "14px" }}>
            Note: If two-factor authentication (2FA) is enabled, you will be
            prompted to enter a verification code during the login for security
            purposes.
          </Typography>

          <Typography
            variant="h4"
            component={"h4"}
            sx={{ mt: 2, fontWeight: 400, display: "flex", fontSize: "14px" }}
          >
            <Typography variant="h4" component={"span"} sx={{ fontSize: "14px" }}>
              Status: &nbsp;
            </Typography>
            {loader === true ? (
              <Skeleton animation="wave" width={80} sx={{ ml: 1 }} />
            ) : (
              `${admin && admin?.two_factor_authentication === false ? "Disabled" : "Enabled"} `
            )}
          </Typography>

          <Button
            startIcon={admin && admin?.two_factor_authentication === false ? <ToggleOnOutlinedIcon /> : <ToggleOffOutlinedIcon />}
            size="small"
            variant="contained"
            color="secondary"
            sx={{
              minWidth: "100px",
              fontSize: "13px",
              mt: 2
            }}
            disabled={loader}
            onClick={(e) => onChange2faClick(e)}
          >
            {loader ? (
              <CircularProgress
                variant="indeterminate"
                sx={{ color: "#fff" }}
                size={24}
              />
            ) : (
              `${admin && admin?.two_factor_authentication === false ? "Enable" : "Disable"} 2FA`
            )}
          </Button>
        </Grid>
      </Grid>
    </>
  );
};

export default connect(null, {
  loadUser,
  Update2faStatus,
})(TwoFactorAuth);
