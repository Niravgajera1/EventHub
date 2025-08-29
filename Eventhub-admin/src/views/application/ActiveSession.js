import { useEffect, useState } from "react";

// material-ui
import {
  CircularProgress,
  Button,
  Typography,
  Grid,
  IconButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import HighlightOffTwoToneIcon from '@mui/icons-material/HighlightOffTwoTone';
import DesktopWindowsTwoToneIcon from '@mui/icons-material/DesktopWindowsTwoTone';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import DeleteIcon from '@mui/icons-material/Delete';
import CancelPresentationIcon from '@mui/icons-material/CancelPresentation';

// Project import
import { useDispatch } from "store";
import { openSnackbar } from "store/slices/snackbar";
import { getLoginSession, deleteSession } from "store/slices/userLoginAction";
import { NotesDataLoader } from "ui-component/cards/Skeleton/TableLoader"

// Assets
import DeleteImage from "assets/images/icons/DeleteImage.svg";

// Third Party
import { connect, useSelector } from "react-redux";
import moment from "moment";

const deviceStateSX = {
  display: 'inline-flex',
  alignItems: 'center',
  '& >svg': {
    width: 12,
    height: 12,
    mr: 0.5
  }
};


const ActiveSession = ({ getLoginSession, deleteSession }) => {

  const dispatch = useDispatch();
  const { loginDetails } = useSelector((state) => state.auth);

  const [loading, setLoading] = useState(false)

  const [openBox, setOpenBox] = useState(false);

  const [deleteData, setDeleteData] = useState({})
  const [loadingDelete, setLoadingDelete] = useState(false);

  useEffect(() => {
    setLoading(true)
    getLoginSession().then((res) => {
      setLoading(false)
    })
  }, [])

  const handleOpen = (res) => {
    setDeleteData(res)
    setOpenBox(true)
  }
  const handledelete = () => {
    setLoadingDelete(true)

    deleteSession(deleteData._id).then((res) => {
      setOpenBox(false)
      getLoginSession().then(() => {
        setLoadingDelete(false)
      })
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
      setLoadingDelete(false)
      dispatch(
        openSnackbar({
          open: true,
          message: err.response.data.message,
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

  /*
    This function calculates the difference between the current date and the input date.
    It returns a string that represents the difference in days, hours, or minutes.
    Input
    - dateString: A string representing a date in the format "YYYY-MM-DDTHH:MM:SSZ"
    Output
    - A string representing the difference between the current date and the input date
  */
  function getTimeDifference(dateString) {
    const currentDate = new Date();
    const inputDate = new Date(dateString);

    // Calculate the difference in time (milliseconds)
    const timeDifference = currentDate - inputDate;

    // Convert milliseconds to different units
    const daysDifference = Math.floor(timeDifference / (1000 * 3600 * 24));
    const hoursDifference = Math.floor(timeDifference / (1000 * 3600)) % 24;
    const minutesDifference = Math.floor(timeDifference / (1000 * 60)) % 60;

    // Determine the output based on the difference
    if (daysDifference > 0) {
      return `Active ${daysDifference} days ago`;
    } else if (hoursDifference > 0) {
      return `Active ${hoursDifference} hours ago`;
    } else if (minutesDifference > 0) {
      return `Active ${minutesDifference} minutes ago`;
    } else {
      return 'Active just now'; // If it's less than a minute ago
    }
  }

  return (
    <>
      <Grid item xs={12}>
        <Typography sx={{ fontSize: "14px", fontWeight: 550 }} >
          Active Sessions
        </Typography>

        <Grid container direction="column" sx={{ pt: 3, gap: 1.5 }}>
          {!loading && loginDetails?.length > 0 && loginDetails?.map((res) => (
            <Grid item xs={12}>
              <Grid container alignItems="center" spacing={1}>

                <Grid item>
                  <DesktopWindowsTwoToneIcon sx={{ fontSize: '1.15rem' }} />
                </Grid>

                <Grid item xs zeroMinWidth>
                  <Typography variant="subtitle1" sx={{ fontSize: "12px" }}>
                    {res.device}{' '}
                    <Typography component="span" variant="caption">
                      | {res.ip_address}
                    </Typography>{' '}
                  </Typography>
                </Grid>

                <Grid item>
                  <Typography
                    sx={{ ...deviceStateSX, color: res.is_login ? 'success.dark' : "#9e9e9e" }}
                    color={"success"}
                    variant="caption"
                  >
                    <FiberManualRecordIcon />
                    {res.is_login ? "Current Active" : getTimeDifference(res.date)}
                    <IconButton size="large" onClick={() => handleOpen(res)}>
                      <HighlightOffTwoToneIcon sx={{ fontSize: '1.15rem', color: "red" }} />
                    </IconButton>
                  </Typography>
                </Grid>

              </Grid>
            </Grid>
          ))}

          {loading && <NotesDataLoader rows={5} />}

          {!loading && loginDetails?.length === 0 && (
            <Typography variant="subtitle1" sx={{ fontSize: "12px" }}>
              No active session found
            </Typography>
          )}
        </Grid>
      </Grid>

      <Dialog
        open={openBox}
        onClose={() => setOpenBox(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        sx={{ minWidth: "300px" }}
      >
        {openBox && (
          <>
            <DialogTitle id="alert-dialog-title" sx={{ p: "10px", pt: "14px" }} align="center">
              <img src={DeleteImage} alt="delete" />
            </DialogTitle>

            <DialogContent sx={{ pb: "6px" }}>
              <DialogContentText id="alert-dialog-description" align="center" sx={{ fontSize: "16px" }}>

                <Typography variant="body2" component="p" sx={{ fontWeight: 500 }}>
                  Are you sure you want to remove {" "}
                  {deleteData?.device} session?
                </Typography>

                {deleteData?.is_login === true && (
                  <Typography variant="caption" component="p" sx={{ mt: 1, mb: 1, textAlign: "start", fontWeight: 500 }}>
                    Note : You will be logged out if you remove this session.
                  </Typography>
                )}
              </DialogContentText>
            </DialogContent>

            <DialogActions sx={{ justifyContent: "center", pb: "12px" }}>
              <Button
                startIcon={<CancelPresentationIcon />}
                sx={{
                  minWidth: "100px",
                  borderColor: 'gray',
                  color: 'gray',
                  '&:hover': {
                    borderColor: 'darkgray',
                  },
                  fontSize: "13px"
                }}
                disabled={loadingDelete}
                onClick={() => setOpenBox(false)}
                color="secondary"
                variant="outlined"
              >
                Cancel
              </Button>

              <Button
                startIcon={< DeleteIcon />}
                disabled={loadingDelete}
                onClick={handledelete}
                autoFocus
                color="secondary"
                variant="contained"
                sx={{
                  minWidth: "100px",
                  fontSize: "13px",
                }}
              >
                {loadingDelete ? (<CircularProgress sx={{ color: "#fff" }} variant="indeterminate" size={24} />) : 'Delete'}
              </Button>

            </DialogActions>
          </>
        )}
      </Dialog>
    </>
  )
}
export default connect(null, { getLoginSession, deleteSession })(ActiveSession) 