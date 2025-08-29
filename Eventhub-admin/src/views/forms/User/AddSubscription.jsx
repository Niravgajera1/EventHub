import PropTypes from 'prop-types';
import React from "react"
// material-ui
import {
  Box,
  Button,
  Drawer,
  Grid,
  Typography,
  CircularProgress,
  TextField,
} from '@mui/material';

import moment from "moment";
import * as yup from 'yup';
import {  activateSubscription, getUserSubscription } from "store/slices/subscriptionAction";
import { useFormik } from 'formik';
import { connect } from "react-redux";
import { useParams } from 'react-router-dom';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import AnimateButton from 'ui-component/extended/AnimateButton';
import { openSnackbar } from 'store/slices/snackbar';
import { useDispatch } from 'store';
import * as Yup from "yup";
import {
  LocalizationProvider,
  DatePicker,
} from "@mui/x-date-pickers";
import calenderIcon from "assets/images/calendar4.svg";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { enGB } from "date-fns/locale";

const validationSchema = yup.object({
  date: Yup.date()
    .nullable()
    .typeError("Must be a valid date")
    .min(
      // Compare only dates (ignore time)
      new Date(new Date().setHours(0, 0, 0, 0)), 
      "Date cannot be in the past"
    )
});
const CalendarIcon = () => <img src={calenderIcon} alt="Calendar" />;
// ==============================|| KANBAN BACKLOGS - ADD STORY ||============================== //

const AddSubscription = ({ open, handleDrawerOpen, setIsActivateDisabled, setIsDeactivateDisabled, activateSubscription, getUserSubscription }) => {
  const dispatch = useDispatch();
  const { id } = useParams()
  const [disableUpdateLoader, setDisableUpdateLoader] = React.useState(false);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      date: null,
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Form submitted with values:", values);
      setDisableUpdateLoader(true)
      let obj = {
        user: id,
        date: values.date ? moment(values.date).format("MM/DD/YYYY") :""
      }

      activateSubscription(obj)
        .then((res) => {
          setDisableUpdateLoader(false)
          handleDrawerOpen()
          getUserSubscription(id, 1, 20).then((res) => {
            if (res?.active_subscription) {
              setIsActivateDisabled(true)
              setIsDeactivateDisabled(false)
            }
            else {
              setIsActivateDisabled(false)
              setIsDeactivateDisabled(true)
            }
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

        })
        .catch((err) => {
          setDisableUpdateLoader(false)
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
  });



  return (
    <Drawer
      sx={{
        ml: open ? 3 : 0,
        flexShrink: 0,
        zIndex: 1200,
        overflowX: 'hidden',
        width: { xs: 320, md: 450 },
        '& .MuiDrawer-paper': {
          height: '100vh',
          width: { xs: 320, md: 450 },
          position: 'fixed',
          border: 'none',
          borderRadius: '0px'
        }
      }}
      variant="temporary"
      anchor="right"
      open={open}
      ModalProps={{ keepMounted: true }}
      onClose={handleDrawerOpen}
    >
      {open && (
        <Box sx={{ p: 3 }}>
          <form onSubmit={formik.handleSubmit} noValidate>

            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography sx={{ fontSize: "14px", fontWeight: 500, marginBottom: 2 }}>Activate Subscription</Typography>
              </Grid>
              <Grid item xs={12} >
                <Grid container alignItems="center" spacing={2}>
                  <Grid item xs={12} sm={3.5}>
                    <Typography variant="subtitle1" sx={{ fontSize: "13px" }}>Start Date   <span style={{ color: "red" }}>*</span> :</Typography>
                  </Grid>
                  <Grid item xs={12} sm={8.5}>
                    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enGB}>
                      <DatePicker
                        id="date"
                        name="date"
                        format='MM/DD/YYYY'
                        inputFormat="MM/dd/yyyy"
                        disablePast={true}
                        components={{
                          OpenPickerIcon: CalendarIcon,
                        }}
                        label="Date *"

                        renderInput={(props) => (
                          <TextField
                            variant="outlined"
                            fullWidth
                            InputProps={{
                              readOnly: true,  // Prevents typing
                              onClick: props.onClick, // Allows calendar to open on click
                            }}
                            {...props}
                            size="small"
                            // Add these two lines:
                            error={Boolean(formik.touched.date && formik.errors.date)}
                            helperText={formik.touched.date && formik.errors.date}
                            onKeyDown={(e) => {
                              // Prevent any key presses except Tab, arrow keys, and Enter
                              const allowedKeys = [
                                'Tab',
                                'ArrowLeft',
                                'ArrowRight',
                                'ArrowUp',
                                'ArrowDown',
                                'Escape',
                                "Enter" 
                              ];
                              if (!allowedKeys.includes(e.key)) {
                                e.preventDefault();
                              }
                              if (e.key === 'Enter') {
                                e.preventDefault(); // Prevent default form behavior
                                formik.handleSubmit(); // Manually trigger form submission
                              }
                            }}
                            
                          />
                        )}  
                        value={formik.values.date || new Date()}
                        onChange={(newValue) => {
                          formik.setFieldValue("date", newValue);
                          formik.setFieldTouched("date", true); // Mark as touched on change
                        }}
                      />

                    </LocalizationProvider>

                  </Grid>
                </Grid>
              </Grid>



              <Grid item xs={12}>
                <AnimateButton>
                  <Button startIcon={<ExitToAppIcon />} fullWidth variant="contained" type="submit" disabled={disableUpdateLoader} sx={{
                    background:
                      '#FF5A17',
                    borderRadius: "10px",

                    fontSize: "13px",
                    "&:hover": {
                      background:
                        '#FF5A17',
                    },
                  }}>
                    {disableUpdateLoader ? (<CircularProgress sx={{ color: "#fff" }} variant="indeterminate" size={26} />) : "Activate"}
                  </Button>
                </AnimateButton>
              </Grid>
            </Grid>

          </form>
        </Box>
      )}
    </Drawer>
  );
};

AddSubscription.propTypes = {
  open: PropTypes.bool,
  handleDrawerOpen: PropTypes.func
};

export default connect(null, {  activateSubscription, getUserSubscription })(AddSubscription);
