import { useEffect, useState } from "react";
import PropTypes from 'prop-types';

// project-imports
import { loadUser } from "store/slices/userLoginAction";

// material-ui
import {
   
    Button,
    Typography,
    TextField,
    Grid,
    FormControl,
    InputLabel,
    OutlinedInput,
    CircularProgress,
    Skeleton
} from "@mui/material";
import { useTheme } from '@mui/material/styles';



// Third Party
import { connect, useSelector } from "react-redux";

const ViewProfile = props => {

    const theme = useTheme();

    const [loader, setLoader] = useState(false);

    // useEffect(() => {
    //     setLoader(true);
    //     props.loadUser().then((res) => {
    //         setLoader(false);
    //     });
    // }, [props]);
    const auth = useSelector((state) => state.auth);
    const { admin } = auth;
    console.log("admin",admin);

    return (
        <>
            {/* <Grid container spacing={gridSpacing}>
                <Grid item lg={12} xs={12}>
                    <SubCard
                        title={
                            <Grid container spacing={2} alignItems="center">
                                <Grid item>
                                    {loader === true ? (
                                        <Skeleton variant="circular" width={45} height={45} />
                                    ) : (
                                        <Avatar alt="User 1" src={admin?.profile_pic} />
                                    )}
                                </Grid>
                                <Grid item xs zeroMinWidth>
                                    <Typography align="left" variant="subtitle1">
                                        {loader === true ? (
                                            <Skeleton width={"35%"} height={20} variant="text" animation="wave" />
                                        ) : (
                                            `${admin?.first_name ? admin?.first_name : ""} ${admin?.middle_name ? admin?.middle_name : ""} ${admin?.last_name ? admin?.last_name : ""}`
                                        )}
                                    </Typography>
                                    <Typography align="left" variant="subtitle2">
                                        {loader === true ? (
                                            <Skeleton width={"10%"} height={20} variant="text" animation="wave" />
                                        ) : (
                                            admin?.team_role
                                        )}
                                    </Typography>
                                </Grid>
                            </Grid>
                        }
                        contentSX={{ padding: "0px 12px !important" }}
                    >
                        <List component="nav" aria-label="main mailbox folders" sx={{ p: 0 }}>
                            {loader === true ? (
                                <Skeleton width={"100%"} height={50} variant="text" animation="wave" />
                            ) : (
                                <ListItemButton
                                    sx={{
                                        "&.MuiButtonBase-root:hover": {
                                            backgroundColor: "#fafafa",
                                            color: "#4994EC",
                                            "& .MuiListItemIcon-root": {
                                                color: "#4994EC"
                                            }
                                        },
                                        "& .MuiListItemIcon-root:hover": {
                                            color: "#4994EC"
                                        }
                                    }}
                                >
                                    <ListItemIcon>
                                        <MailIcon sx={{ fontSize: '1.3rem' }} />
                                    </ListItemIcon>
                                    <ListItemText primary={<Typography variant="subtitle1">Email</Typography>} />
                                    <ListItemSecondaryAction>
                                        <Typography variant="subtitle2" align="right">
                                            {admin?.email}
                                        </Typography>
                                    </ListItemSecondaryAction>
                                </ListItemButton>
                            )}
                            <Divider />
                            {loader === true ? (
                                <Skeleton width={"100%"} height={50} variant="text" animation="wave" />
                            ) : (
                                <ListItemButton
                                    sx={{
                                        "&.MuiButtonBase-root:hover": {
                                            backgroundColor: "#fafafa",
                                            color: "#4994EC",
                                            "& .MuiListItemIcon-root": {
                                                color: "#4994EC"
                                            }
                                        },
                                        "& .MuiListItemIcon-root:hover": {
                                            color: "#4994EC"
                                        }
                                    }}
                                >
                                    <ListItemIcon>
                                        <PhonelinkRingIcon sx={{ fontSize: '1.3rem' }} />
                                    </ListItemIcon>
                                    <ListItemText primary={<Typography variant="subtitle1">Phone</Typography>} />
                                    <ListItemSecondaryAction>
                                        <Typography variant="subtitle2" align="right">
                                            {admin?.primary_phone !== "null" && admin?.primary_phone !== null && admin?.primary_phone !== undefined ? admin?.primary_phone : "N/A"}
                                        </Typography>
                                    </ListItemSecondaryAction>
                                </ListItemButton>
                            )}
                            <Divider />
                            {loader === true ? (
                                <Skeleton width={"100%"} height={50} variant="text" animation="wave" />
                            ) : (
                                <ListItemButton
                                    sx={{
                                        "&.MuiButtonBase-root:hover": {
                                            backgroundColor: "#fafafa",
                                            color: "#4994EC",
                                            "& .MuiListItemIcon-root": {
                                                color: "#4994EC"
                                            }
                                        },
                                        "& .MuiListItemIcon-root:hover": {
                                            color: "#4994EC"
                                        }
                                    }}
                                >
                                    <ListItemIcon>
                                        {admin?.gender === 1 ? <MaleIcon sx={{ fontSize: '1.3rem' }} /> : admin?.gender === 2 ? <FemaleIcon sx={{ fontSize: '1.3rem' }} /> : ""}
                                    </ListItemIcon>
                                    <ListItemText primary={<Typography variant="subtitle1">Gender</Typography>} />
                                    <ListItemSecondaryAction>
                                        <Typography variant="subtitle2" align="right">
                                            {admin?.gender !== "null" && admin?.gender !== null && admin?.gender !== undefined && admin?.gender === 1 ? "Male" : admin?.gender === 2 ? "Female" : "N/A"}
                                        </Typography>
                                    </ListItemSecondaryAction>
                                </ListItemButton>
                            )}
                            <Divider />
                            {loader === true ? (
                                <Skeleton width={"100%"} height={50} variant="text" animation="wave" />
                            ) : (
                                <ListItemButton
                                    sx={{
                                        "&.MuiButtonBase-root:hover": {
                                            backgroundColor: "#fafafa",
                                            color: "#4994EC",
                                            "& .MuiListItemIcon-root": {
                                                color: "#4994EC"
                                            }
                                        },
                                        "& .MuiListItemIcon-root:hover": {
                                            color: "#4994EC"
                                        }
                                    }}
                                >
                                    <ListItemIcon>
                                        <PinDropIcon sx={{ fontSize: '1.3rem' }} />
                                    </ListItemIcon>
                                    <ListItemText primary={<Typography variant="subtitle1">Location</Typography>} />
                                    <ListItemSecondaryAction>
                                        <Typography variant="subtitle2" align="right">
                                            {admin?.address !== "null" && admin?.address !== null && admin?.address !== undefined ? admin?.address : "N/A"}
                                        </Typography>
                                    </ListItemSecondaryAction>
                                </ListItemButton>
                                
                            )}
                        </List>
                    </SubCard>
                </Grid>
            </Grid> */}

            <Grid container spacing={1}>

                {/* Name */}
                <Grid item xs={12} md={6}>
                    <FormControl fullWidth sx={{ ...theme.typography.customInput }} color="primary">
                        <InputLabel htmlFor="outlined-adornment-name-login">
                            Name <span style={{ color: "red" }}>*</span>
                        </InputLabel>
                        <OutlinedInput
                            id="outlined-adornment-name-login"
                            type="text"
                            name="name"
                            label="Name"
                            // value={formik.values.name}
                            // onChange={formik.handleChange}
                            // error={formik.touched.name && Boolean(formik.errors.name)}
                            // onBlur={formik.handleBlur}
                        />
                        {/* {formik.touched.name && formik.errors.name && (
                            <Typography color="error" variant="caption">
                                {formik.errors.name}
                            </Typography>
                        )} */}
                    </FormControl>
                </Grid>

                {/* Email */}
                <Grid item xs={12} md={6}>
                    <FormControl
                        fullWidth
                        sx={{ ...theme.typography.customInput }}
                        color="primary"
                    >
                        <InputLabel htmlFor="email">
                            Email Address <span style={{ color: "red" }}>*</span>
                        </InputLabel>
                        <OutlinedInput
                            id="email"
                            type="email"
                            name="email"
                            label="Email Address"
                            // value={formik.values.email}
                            // readOnly={true}
                            // onChange={formik.handleChange}
                            // error={formik.touched.email && Boolean(formik.errors.email)}
                            // onBlur={formik.handleBlur}
                        />
                        {/* {formik.touched.email && formik.errors.email && (
                            <Typography
                                color="error"
                                variant="caption"
                                id="standard-weight-helper-text-password-login"
                            >
                                {formik.errors.email}
                            </Typography>
                        )} */}
                    </FormControl>
                </Grid>

                {/* Profile Pic */}
                <Grid item xs={12} md={6}>
                    <Typography variant="subtitle1" sx={{ mt: 1, color: "#616161" }}>
                        Profile Picture <span style={{ color: "red" }}>*</span>
                    </Typography>
                    <TextField
                        fullWidth
                        type="file"
                        inputProps={{ accept: "image/*" }}
                        sx={{ mt: 0.5 }}
                        variant="outlined"
                        // onChange={(e) => handleFileChange(e)}
                        required
                        color="primary"
                    />
                    <Typography variant="body1" component="p" sx={{ mt: 0.5 }}>
                        (Note: Only JPG,JPEG,PNG,GIF,SVG image type allowed)
                    </Typography>
                    {/* {fileErr.length > 0 ? (
                        <Typography
                            component="p"
                            variant="caption"
                            sx={{ color: "red" }}
                            className="invalid-text"
                        >
                            {fileErr}
                        </Typography>
                    ) : null} */}
                </Grid>
                {/* {imagePreview && mainLoader === false && (
                    <Grid item xs={12}>
                        <img
                            src={imagePreview}
                            alt="adminpic"
                            style={{ width: "100px", height: "auto" }}
                        />
                    </Grid>
                )}{" "} */}
            </Grid>

            <Button
                size="small"
                type="submit"
                variant="contained"
                color="primary"
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    mt: 2,
                    borderRadius: '10px',
                    padding: "5px 20px",
                    fontSize: "16px"
                }}
                disabled={loader}
            >
                {loader ? (<CircularProgress variant="indeterminate" color="inherit" size={24} />) : ("Save")}
            </Button>
        </>
    )
}

ViewProfile.propTypes = {
    loadUser: PropTypes.func.isRequired,
}

export default connect(null, {
    loadUser,
})(ViewProfile);