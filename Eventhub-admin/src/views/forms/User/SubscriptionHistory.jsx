import React, { useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  MenuItem,
  Select,
  Pagination,
  TableHead,
  CircularProgress,
  TableRow,
  Button,
  Grid,
  Chip,
  TableContainer,
  Divider, Dialog,
  DialogActions,
  DialogContent,
  DialogContentText, Typography
} from "@mui/material";
import { UserTableLoader5 } from "ui-component/cards/Skeleton/TableLoader";
import CancelPresentationIcon from '@mui/icons-material/CancelPresentation';
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import { useTheme } from "@mui/material/styles";
import MainCard from "ui-component/cards/MainCard";
import { useParams } from "react-router-dom";
// import AddSubscription from "./AddSubscription";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import { connect, useSelector } from "react-redux";
import { useDispatch } from "store";
import { openSnackbar } from "store/slices/snackbar";
import { getUserSubscription, deactivateSubscription } from "store/slices/subscriptionAction";
import moment from "moment";
import { makeStyles } from "@mui/styles";
import MuiTooltip from "@mui/material/Tooltip";
import AddSubscription from "./AddSubscription";
import { StyledTableCell } from "ui-component/StyledTableCell";

const SubscriptionHistory = ({ getUserSubscription, deactivateSubscription }) => {
  const theme = useTheme();
  const { id } = useParams();
  const { userSubscriptionList } = useSelector((state) => state?.subscription);
  let subscriptionId = userSubscriptionList?.docs?.length > 0 && userSubscriptionList?.docs[0]?.status == 1 && userSubscriptionList?.docs[0]?._id
  const dispatch = useDispatch();
  const [rowsPerPage, setRowsPerPage] = React.useState(20);
  const [loading, setLoading] = React.useState(false);

  const [page, setPage] = React.useState(1);
  const [openDrawer, setOpenDrawer] = React.useState(false);
  const [openBox, setOpenBox] = React.useState(false);
  const [disableBtnLoader, setDisableBtnLoader] = React.useState(false);
  const [isActivateDisabled, setIsActivateDisabled] = React.useState(false);
  const [isDeactivateDisabled, setIsDeactivateDisabled] = React.useState(false);


  const handleDrawerOpen = () => {
    setOpenDrawer((prevState) => !prevState);
  };

  useEffect(() => {
    setLoading(true);
    getUserSubscription(id, 1, rowsPerPage).then((res) => {

      if (res?.active_subscription) {
        setIsActivateDisabled(true)
        setIsDeactivateDisabled(false)
      }
      else {
        setIsActivateDisabled(false)
        setIsDeactivateDisabled(true)
      }
      setLoading(false);
    });
  }, [rowsPerPage]);


  const getMessage = () => {
    if (isDeactivateDisabled) {
      if (subscriptionId) {
        return "No active subscription found to deactivate."

      } else {
        return "No active subscription found to deactivate."
      }

    } else {
      return null
    }

  }

  const handleChange = (e, p) => {
    setPage(p);
    setLoading(true);
    getUserSubscription(id, p, rowsPerPage).then((res) => {
      setLoading(false);
    });
  };


  const handleClickOpen = () => {
    setOpenBox(true);

  };
  const handleClickClose = () => {
    setOpenBox(false);
  };

  const handleDeactivate = () => {


    if (subscriptionId) {
      setDisableBtnLoader(true)
      deactivateSubscription(subscriptionId)
        .then((res) => {

          getUserSubscription(id, page, rowsPerPage)
          setIsActivateDisabled(false)
          setIsDeactivateDisabled(true)
          setDisableBtnLoader(false)
          setOpenBox(false);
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
        })
        .catch((err) => {
          setDisableBtnLoader(false)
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
  }



  const useSelectStyles = makeStyles((theme) => ({
    select: {
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderColor: "#AA1923",
      },
      "&:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: "#AA1923",
      },
    },
  }));

  const classesSelect = useSelectStyles();

  return (
    <>
      <MainCard content={false}>
        <Grid
          item
          xs={12}
          sx={{ display: "flex", justifyContent: "flex-end" }}
        >
          {!loading &&
            <>
              <MuiTooltip
                title={isActivateDisabled ?
                  'Subscription can only be activated if user has no active subscription.' : ''
                }
              >
                <Button
                  onClick={() => setOpenDrawer((prevState) => !prevState)}
                  startIcon={<AddOutlinedIcon />}
                  disabled={isActivateDisabled}
                  variant="contained"
                  sx={{
                    float: "right",
                    background:
                      "#FF5A17",
                    borderRadius: "7px",
                    fontSize: "13px",
                    color: "#fff",
                    '&.Mui-disabled': {
                      color: 'white', // Ensure color stays white even when disabled
                      cursor: "not-allowed !important",
                      pointerEvents: 'all !important',
                      background: '#FF5A17'
                    },
                    "&:hover": {
                      background:
                        "#FF5A17",
                    },

                  }}
                >
                  Activate Subscription
                </Button>
              </MuiTooltip>
              <MuiTooltip
                title={isDeactivateDisabled ? "No active subscription found to deactivate." : ""}
              >
                <Button
                  disabled={isDeactivateDisabled}
                  startIcon={<RemoveCircleOutlineIcon />}
                  variant="outlined"
                  sx={{
                    float: "right",

                    borderRadius: "7px",
                    fontSize: "13px",
                    ml: 1,
                    borderColor: "gray",
                    color: "gray",
                    '&.Mui-disabled': {
                      color: 'gray',
                      borderColor: "gray",
                      cursor: "not-allowed !important",
                      pointerEvents: 'all !important'
                    },
                    "&:hover": {
                      borderColor: "darkgray",
                    },
                  }}
                  onClick={handleClickOpen}

                >
                  {'Deactivate Subscription'}
                </Button>
              </MuiTooltip>
            </>
          }
        </Grid>
        <Divider sx={{ width: "100%", marginTop: "15px" }} />
        <TableContainer >
          <Table sx={{ border: "1px solid #FFF0EA" }} >
            <TableHead>
              <TableRow>
                <StyledTableCell sx={{ width: "22%" }}>Plan Name</StyledTableCell>
                <StyledTableCell sx={{ width: "22%" }}>Start Date</StyledTableCell>
                <StyledTableCell sx={{ width: "22%" }}>End Date</StyledTableCell>
                <StyledTableCell align="center" sx={{ width: "24%" }}>
                  Amount
                </StyledTableCell>
                <StyledTableCell align="left" sx={{ width: "6%" }}>
                  Status
                </StyledTableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {!loading &&
                userSubscriptionList?.docs?.map((user) => (
                  <TableRow key={user._id} hover>
                    <TableCell>
                      {user?.plan ? user?.plan : "N/A"}
                    </TableCell>
                    <TableCell>
                      {user.start_date
                        ? moment(user.start_date).format("MM/DD/YYYY")
                        : "N/A"}
                    </TableCell>
                    <TableCell>
                      {user.expiry_date
                        ? moment(user.expiry_date).format("MM/DD/YYYY")
                        : "N/A"}
                    </TableCell>
                    <TableCell align="center">{user.price}</TableCell>
                    <TableCell align="end">
                      {user.status == "1" && (
                        <Chip
                          label="Active"
                          size="small"
                          sx={{
                            background: theme.palette.success.light + 60,
                            color: theme.palette.success.dark,
                          }}
                        />
                      )}
                      {user.status == "2" && (
                        <>
                          <Chip
                            label={"Inactive"}
                            size="small"
                            sx={{
                              background: theme.palette.orange.light + 80,
                              color: theme.palette.orange.dark,
                            }}
                          />
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              {loading && <UserTableLoader5 rows={10} />}
              {!loading && userSubscriptionList?.docs?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    <Typography
                      variant="h5"
                      component="h6"
                      sx={{ fontSize: "1rem" }}
                    >
                      No subscription history found
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <Grid item xs={12} sx={{ p: 2 }}>
          {!loading && (
            <Grid container justifyContent="space-between" spacing={2}>
              <Grid item>
                <Pagination
                  count={userSubscriptionList?.totalPages}
                  color="secondary"
                  page={page}
                  onChange={handleChange}
                  size="small"

                />
              </Grid>
              <Grid item>
                <Select
                  className={classesSelect.select}
                  labelId="demo-simple-select-label"
                  id="demo-simple-select-standard"
                  variant="outlined"
                  onChange={(e) => {
                    setPage(1);
                    setRowsPerPage(e.target.value);
                  }}
                  value={rowsPerPage}
                  label="Select"
                  size="small"
                  sx={{
                    fontSize: "12px",
                    "& legend": { display: "none" },
                    "& fieldset": { top: 0 },

                  }}
                  MenuProps={{
                    anchorOrigin: {
                      vertical: "top",
                      horizontal: "right",
                    },
                    transformOrigin: {
                      vertical: "bottom",
                      horizontal: "right",
                    },
                    getContentAnchorEl: null,
                  }}
                >
                  <MenuItem value={20} sx={{ fontSize: "12px" }}>
                    {" "}
                    20 Rows
                  </MenuItem>
                  <MenuItem value={30} sx={{ fontSize: "12px" }}>
                    {" "}
                    30 Rows
                  </MenuItem>
                  <MenuItem value={50} sx={{ fontSize: "12px" }}>
                    {" "}
                    50 Rows
                  </MenuItem>
                </Select>
              </Grid>
            </Grid>
          )}
        </Grid>
        <Dialog
          open={openBox}
          onClose={handleClickClose}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
          sx={{ p: 3 }}


        >
          {openBox && (
            <>

              <DialogContent>
                <DialogContentText id="alert-dialog-description" sx={{ textAlign: "center" }}>
                  <Typography variant="body2" component="span" >
                    {subscriptionId ? "Are you sure you want to deactivate subscription?" : "No Active subscription found to deactivate."}
                  </Typography>
                </DialogContentText>
              </DialogContent>
              {subscriptionId ? <DialogActions sx={{ display: "flex", justifyContent: "center", paddingBottom: "16px !important" }}>
                <Button
                  sx={{
                    height: '35px',
                    width: '100px',
                    borderRadius: '7px',

                    borderColor: 'gray',
                    color: 'gray',
                    '&:hover': {
                      borderColor: 'darkgray',
                    },
                    fontSize: "13px"
                  }}
                  onClick={handleClickClose}
                  disabled={disableBtnLoader}
                  color="secondary"
                  variant="outlined"
                  startIcon={<CancelPresentationIcon />}
                >
                  Cancel
                </Button>

                <Button
                  startIcon={<RemoveCircleOutlineIcon />}
                  onClick={handleDeactivate}
                  autoFocus
                  variant="contained"
                  disabled={disableBtnLoader}
                  sx={{
                    height: '35px',
                    width: "100px",
                    borderRadius: '7px',

                    color: 'white',
                    background: '#FF5A17',
                    fontSize: '13px',
                    '&:hover': {
                      borderColor: '#AA1923',
                      background: '#FF5A17',
                      color: 'white',
                    },
                  }}
                >
                  {disableBtnLoader ? (
                    <CircularProgress
                      size={24}
                      sx={{
                        ":hover": { color: "#fff" },

                        color: "#fff",
                      }}
                    />
                  ) : (
                    "Continue"
                  )}

                </Button>
              </DialogActions> : null}
            </>
          )}
        </Dialog>
      </MainCard>
      {openDrawer && (
        <AddSubscription
          open={openDrawer}
          handleDrawerOpen={handleDrawerOpen}
          setIsActivateDisabled={setIsActivateDisabled}
          setIsDeactivateDisabled={setIsDeactivateDisabled}
        />
      )}
    </>
  );
};

export default connect(null, { getUserSubscription, deactivateSubscription })(SubscriptionHistory);
