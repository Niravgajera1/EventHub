import React, { useEffect, useState } from 'react';
import { Grid, Button, CircularProgress, Typography, TextField, Divider, Skeleton } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import { getSettings, updateSettings } from "store/slices/settingsAction";
import MainCard from 'ui-component/cards/MainCard';
import * as yup from 'yup';
import { useSelector, connect } from "react-redux";
import { useDispatch } from "store";
import { useFormik } from 'formik';
import { openSnackbar } from "store/slices/snackbar";
import { element } from 'prop-types';

const validationSchema = yup.object({

  ios: yup.string()
    .matches(/^\d{1,3}(\.\d{1,3}){0,2}$/, 'Invalid iOS version format (e.g. 14.4.2). Each part should have 1 to 3 digits.')
    .required('iOS version is required'),

  andriod: yup.string()
    .matches(/^\d{1,3}(\.\d{1,3}){0,2}$/, 'Invalid Android version format (e.g. 14.4.2). Each part should have 1 to 3 digits.')
    .required('Android version is required'),
  admin_email: yup.string().trim()
    .email('Invalid email format')
    .required('Admin Email is required'),
  eng_app_text: yup.string().trim().required('English Update Text is required').max(56, 'Maximum 56 characters allowed'),
  arb_app_text: yup.string().trim().required('Arabic Update Text is required').max(56, 'Maximum 56 characters allowed')
});



const Settings = ({ getSettings, updateSettings }) => {
  const [loading, setLoading] = React.useState(false);
  const [loading_api, setLoading_api] = React.useState(false);
  const dispatch = useDispatch();
  const { settingsData } = useSelector((state) => state.settings);
  const [updateSetting, setUpdateSetting] = useState(false);
  useEffect(() => {
    setLoading(true)
    getSettings().then((res) => {
      setLoading(false)
      formik.setFieldValue("ios", res[0]?.ios_version ? res[0]?.ios_version : "");
      formik.setFieldValue("andriod", res[0]?.android_version ? res[0]?.android_version : "");
      formik.setFieldValue("eng_app_text", res[0]?.eng_app_text ? res[0]?.eng_app_text : "");
      formik.setFieldValue("admin_email", res[0]?.admin_email ? res[0]?.admin_email : "");
      formik.setFieldValue("arb_app_text", res[0]?.arb_app_text ? res[0]?.arb_app_text : "");
    });
  }, []);

  const formik = useFormik({
    initialValues: {

      ios: settingsData?.ios_version ? settingsData?.ios_version : '',
      andriod: settingsData?.android_version ? settingsData?.android_version : '',
      eng_app_text: settingsData?.eng_app_text ? settingsData?.eng_app_text : '',
      admin_email: settingsData?.admin_email ? settingsData?.admin_email : '',
      arb_app_text: settingsData?.arb_app_text ? settingsData?.arb_app_text : ''


    },
    validationSchema,
    onSubmit: (values) => {

      let obj = {
        ios_version: values.ios,
        android_version: values.andriod,
        eng_app_text: values.eng_app_text,
        admin_email: values.admin_email,
        arb_app_text: values.arb_app_text
      };
      if (updateSetting) {
        setLoading_api(true);
        updateSettings(obj)
          .then((res) => {
            setLoading_api(false);
            setUpdateSetting(false)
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
            setLoading_api(false);
            setUpdateSetting(false)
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
      else {
        dispatch(
          openSnackbar({
            open: true,
            message: "No changes found to update",
            variant: "alert",
            alert: {
              color: "info",
            },
            transition: "Fade",
            anchorOrigin: { vertical: "top", horizontal: "right" },
          })
        );
      }


    }
  });

  const handleChange = (event) => {
    formik.handleChange(event); // Call Formik's handleChange
    setUpdateSetting(true); // Set updateSettings to true when any field changes
  };
  return (
    <>
      <MainCard
        content={false}
        title={
          <Typography
            sx={{ color: "#212121", fontSize: "14px", fontWeight: 600 }}
            variant="h5"
          >
            Settings
          </Typography>

        }

      >
        <Divider sx={{ width: "100%" }} />
        <form onSubmit={formik.handleSubmit} noValidate>
          <Grid container spacing={2} alignItems="center" sx={{ padding: "10px 16px" }}>

            <Grid item xs={12} md={6}>
              {
                loading ? <Skeleton variant="text" animation="wave" width="100%" height={70} /> :
                  <Grid container>
                    <Grid item xs={12} >
                      <Typography variant="subtitle1" sx={{ fontSize: "13px" }}>iOS Version<span style={{ color: "red" }}>*</span> {""}
                        :</Typography>

                    </Grid>
                    <Grid item xs={12} >

                      <TextField
                        fullWidth
                        id="acceptance"
                        name="ios"
                        size="small"
                        type='text'
                        placeholder='Please enter iOS version'
                        value={formik.values.ios}
                        onChange={handleChange}
                        error={formik.touched.ios && Boolean(formik.errors.ios)}
                        helperText={formik.touched.ios && formik.errors.ios}
                      />
                    </Grid>
                  </Grid>
              }

            </Grid>
            <Grid item xs={12} md={6}>
              {
                loading ? <Skeleton animation="wave" width="100%" height={70} /> :
                  <Grid container>
                    <Grid item xs={12} >
                      <Typography variant="subtitle1" sx={{ fontSize: "13px" }}>Andriod Version<span style={{ color: "red" }}>*</span> {""}
                        :</Typography>

                    </Grid>
                    <Grid item xs={12} >
                      <TextField
                        fullWidth

                        name="andriod"
                        size="small"
                        type='text'
                        placeholder='Please enter andriod version'
                        value={formik.values.andriod}
                        onChange={handleChange}
                        error={formik.touched.andriod && Boolean(formik.errors.andriod)}
                        helperText={formik.touched.andriod && formik.errors.andriod}
                      />
                    </Grid>
                  </Grid>
              }
            </Grid>


            <Grid item xs={12} md={6}>
              {
                loading ? <Skeleton variant="text" animation="wave" width="100%" height={70} /> :
                  <Grid container>
                    <Grid item xs={12} >
                      <Typography variant="subtitle1" sx={{ fontSize: "13px" }}>Arabic App Update Text<span style={{ color: "red" }}>*</span> {""}
                        :</Typography>

                    </Grid>
                    <Grid item xs={12} >
                      <TextField
                        fullWidth
                        name="arb_app_text"
                        size="small"
                        type='text'
                        placeholder='Please enter Arabic App Update Text'
                        value={formik.values.arb_app_text}
                        onChange={handleChange}
                        error={formik.touched.arb_app_text && Boolean(formik.errors.arb_app_text)}
                        helperText={formik.touched.arb_app_text && formik.errors.arb_app_text}
                      />
                    </Grid>
                  </Grid>
              }
            </Grid>
            <Grid item xs={12} md={6}>
              {
                loading ? <Skeleton variant="text" animation="wave" width="100%" height={70} /> :
                  <Grid container>
                    <Grid item xs={12} >
                      <Typography variant="subtitle1" sx={{ fontSize: "13px" }}>English App Update Text<span style={{ color: "red" }}>*</span> {""}
                        :</Typography>

                    </Grid>
                    <Grid item xs={12} >
                      <TextField
                        fullWidth
                        name="eng_app_text"
                        size="small"
                        type='text'
                        placeholder='Please enter English App Update Text'
                        value={formik.values.eng_app_text}
                        onChange={handleChange}
                        error={formik.touched.eng_app_text && Boolean(formik.errors.eng_app_text)}
                        helperText={formik.touched.eng_app_text && formik.errors.eng_app_text}
                      />
                    </Grid>
                  </Grid>
              }
            </Grid>
            <Grid item xs={12} md={6}>
              {
                loading ? <Skeleton variant="text" animation="wave" width="100%" height={70} /> :
                  <Grid container>
                    <Grid item xs={12} >
                      <Typography variant="subtitle1" sx={{ fontSize: "13px" }}>Admin Email<span style={{ color: "red" }}>*</span> {""}
                        :</Typography>

                    </Grid>
                    <Grid item xs={12} >
                      <TextField
                        fullWidth

                        name="admin_email"
                        size="small"
                        type='text'
                        placeholder='Please enter Admin Email'
                        value={formik.values.admin_email}
                        onChange={handleChange}
                        error={formik.touched.admin_email && Boolean(formik.errors.admin_email)}
                        helperText={formik.touched.admin_email && formik.errors.admin_email}
                      />
                    </Grid>
                  </Grid>
              }
            </Grid>
            <Grid item xs={12}>

              <Button disabled={loading_api} startIcon={<SaveIcon />} variant="contained"
                color="secondary" type="submit" sx={{
                  maxWidth: "100px",
                  fontSize: "13px",
                  mt: 2,
                  mb: 2,
                }}>
                {loading_api ? (
                  <CircularProgress
                    sx={{ color: "#fff" }}
                    variant="indeterminate"
                    size={26}
                  />
                ) : "Save"}
              </Button>

            </Grid>
          </Grid>
        </form>

      </MainCard>

    </>

  );
};

export default connect(null, { getSettings, updateSettings })(Settings);