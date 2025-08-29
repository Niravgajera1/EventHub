import { useState } from "react";

// MUI imports
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import { CircularProgress, DialogContent, Typography } from "@mui/material";
import CancelPresentationIcon from '@mui/icons-material/CancelPresentation';
import { connect, useDispatch, } from "react-redux";
import LogoutIcon from '@mui/icons-material/Logout';
import { logout } from "../../store/slices/userLoginAction";
import { useNavigate } from "react-router-dom";

// import LogoutIcon from "assets/images/auth/logout-icon.svg";
import LogoutIcon1 from "assets/images/logout-illustration.svg";
import { openSnackbar } from "store/slices/snackbar";

const LogoutModal = (props) => {
  // console.log("props logout", props);
  const { open, close, scroll, logout } = props;
  const [loader, setLoader] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const handleLogout = () => {
    setLoader(true);
    // navigate('/login');
    logout().then((res) => {
      console.log(res,"checkres");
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


    setLoader(false);
  };

  return (
    <>
      <Dialog
        disableScrollLock={true}
        open={open}
        onClose={close}
        scroll={scroll}
        aria-labelledby="scroll-dialog-title"
        aria-describedby="scroll-dialog-description"
        PaperProps={{ sx: { borderRadius: "13px", width: "390px" } }}
        sx={{ padding: 0 }}
      >
        <DialogTitle id="scroll-dialog-title" sx={{ pt: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img src={LogoutIcon1} alt="" />
        </DialogTitle>

        <DialogContent sx={{ display: "flex", textAlign: "center", justifyContent: "center", }}>
          <Typography sx={{ color: "#252525", fontSize: "16px", fontWeight: 600, }}>
            Are you sure you want to logout?
          </Typography>
        </DialogContent>

        <DialogActions sx={{ pt: 0.5, display: "flex", justifyContent: "center", }}>
          <Button
            variant="outlined"
            color="error"
            size="small"
            sx={{
              minWidth: "100px",
              borderColor: 'gray',
              color: 'gray',
              '&:hover': {
                borderColor: 'darkgray',
              },
              fontSize: "13px"
            }}
            startIcon={<CancelPresentationIcon />}
            onClick={close}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="secondary"
            size="small"
            sx={{
              minWidth: "100px",
              fontSize: "13px",
            }}
            onClick={handleLogout}
            startIcon={<LogoutIcon />}
          >
            {loader ? (<CircularProgress size={24} color="inherit" variant="indeterminate" />) : ("Logout")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default connect(null, {
  logout,
})(LogoutModal);
