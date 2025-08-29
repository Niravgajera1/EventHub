import React, { useEffect } from "react";
// material-ui
import {
    Box,
    Button,
    FormHelperText,
    Divider,
    Grid,
    TextField,
    Chip,
    Typography,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemSecondaryAction,
    ListItemText,
    CircularProgress,
    Skeleton,
} from "@mui/material";
import FileOpenIcon from '@mui/icons-material/FileOpen';
import SaveIcon from "@mui/icons-material/Save";
import CancelPresentationIcon from "@mui/icons-material/CancelPresentation";
import CommentsDisabledIcon from "@mui/icons-material/CommentsDisabled";
import Avatar from "ui-component/extended/Avatar";
import SubCard from "ui-component/cards/SubCard";
import { gridSpacing } from "store/constant";
import TaskIcon from "@mui/icons-material/Task";
import PhonelinkRingTwoToneIcon from "@mui/icons-material/PhonelinkRingTwoTone";
import PinDropTwoToneIcon from "@mui/icons-material/PinDropTwoTone";
import MailTwoToneIcon from "@mui/icons-material/MailTwoTone";
import { approveUserDocument, getUserDetails } from "store/slices/userAction";
import { connect, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useDispatch } from "store";
import { openSnackbar } from "store/slices/snackbar";
import { useTheme } from "@mui/material/styles";
import BrokenImage from "assets/images/no-picture-available-icon-1.jpg";
import ViewDocumentHistory from "./DocumentHistory";
import PublicIcon from '@mui/icons-material/Public';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import PersonPinCircleIcon from '@mui/icons-material/PersonPinCircle';
import SignpostIcon from '@mui/icons-material/Signpost';


// ==============================|| PROFILE 1 - PROFILE ||============================== //

const Profile = ({ getUserDetails, approveUserDocument }) => {
    const { id } = useParams();
    const theme = useTheme();
    const { userDetails } = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const [loading, setLoading] = React.useState(false);
    const [historyOpen, setHistoryOpen] = React.useState(false);
    const [submitLoader, setSubmitLoader] = React.useState(false);
    const [reason, setReason] = React.useState("");
    const [error, setError] = React.useState("");

    const [status, setStatus] = React.useState(null);
    const [currentDocumentStatus, setCurrentDocumentStatus] =
        React.useState(null);

    const imageOnError = (event) => {
        event.currentTarget.src = BrokenImage;
    };

    useEffect(() => {
        setLoading(true);
        getUserDetails(id).then((res) => {
            setCurrentDocumentStatus(res?.document_status);
            setLoading(false);
        });
    }, []);

    const isReasonProper = () => {
        if (reason.length > 0) {
            if (/^\s+$/.test(reason)) {
                return false; // Return false if the message contains only spaces
            }

            // Check for multiple consecutive spaces in the middle (not at the beginning or end)
        }
        return true; // Return null if no validation error
    };

    const handleSave = () => {
        if (!reason && status == 2) {
            setError("Reason is required");
        } else if (status == 2 && !isReasonProper) {
            setError("No continuous spaces allowed!");
        } else {
            setError("");
            setSubmitLoader(true);
            let newData = {
                document_status: status,
                reason: reason,
            };
            approveUserDocument(id, newData)
                .then((res) => {
                    setReason("");
                    getUserDetails(id).then((res) => {
                        setCurrentDocumentStatus(res.document_status);
                    });
                    setStatus(null);
                    setSubmitLoader(false);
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
                    setSubmitLoader(false);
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
    };
    const isPDF = (url) => {
        return url && url.endsWith('.pdf');
    };

    const handleDocumentClick = (url) => {
        if (url) {
            window.open(url, '_blank');
        }
    };
    return (
        <>
            <Grid container spacing={gridSpacing} >
                <Grid item lg={6} xs={12}>
                    <Grid container direction="column" spacing={gridSpacing}>
                        <Grid item xs={12}>
                            <SubCard
                                title={
                                    <Grid container spacing={2} alignItems="center">
                                        <Grid item>
                                            {loading ? (
                                                <Skeleton variant="rectangular" width={40} height={40} />
                                            ) : (
                                                <Avatar
                                                    alt="User 1"
                                                    src={
                                                        userDetails?.profile_pic
                                                            ? userDetails?.profile_pic
                                                            : ""
                                                    }
                                                />
                                            )}
                                        </Grid>
                                        <Grid item xs zeroMinWidth>
                                            {loading ? (
                                                <Skeleton variant="text" />
                                            ) : (
                                                <Typography align="left" variant="h6">
                                                    {userDetails?.name
                                                        ? userDetails?.name
                                                        : "N/A"}{" "}
                                                </Typography>
                                            )}
                                        </Grid>
                                        {
                                            userDetails.type === 2 &&
                                            <Grid item>
                                                {loading ? <Skeleton variant="text" /> : null}
                                                {!loading && userDetails?.plan_type == 1 && (
                                                    <Chip
                                                        label="Subscribed"
                                                        size="small"
                                                        color="primary"
                                                        sx={{
                                                            background: theme.palette.success.dark,
                                                        }}
                                                    />
                                                )}
                                                {!loading && userDetails.plan_type == 2 && (
                                                    <Chip
                                                        label="Not Subscribed"
                                                        size="small"
                                                        sx={{
                                                            background: theme.palette.primary.dark,
                                                            color: "#fff",
                                                        }}
                                                    />
                                                )}

                                            </Grid>
                                        }
                                    </Grid>
                                }
                                sx={{
                                    ".MuiCardHeader-root": {
                                        paddingTop: "10px",
                                        paddingBottom: "10px",
                                    },
                                }}
                            >
                                <List
                                    component="nav"
                                    aria-label="main mailbox folders"
                                    sx={{ marginY: "-20px" }}
                                >

                                    <Divider />
                                    {userDetails.type === 2 &&
                                        <>

                                            <ListItemButton
                                                sx={{ cursor: "default", "&:hover": { background: "#fff" } }}
                                            >
                                                <ListItemIcon>
                                                    <MailTwoToneIcon sx={{ fontSize: "1.3rem" }} />
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={<Typography variant="h6">Email</Typography>}
                                                />
                                                <ListItemSecondaryAction>
                                                    <Typography variant="subtitle2" align="right">
                                                        {loading ? (
                                                            <Skeleton variant="text" width={100} />
                                                        ) : (
                                                            userDetails?.email
                                                        )}
                                                    </Typography>
                                                </ListItemSecondaryAction>
                                            </ListItemButton>
                                            <Divider />
                                        </>
                                    }
                                    <ListItemButton
                                        sx={{ cursor: "default", "&:hover": { background: "#fff" } }}
                                    >
                                        <ListItemIcon>
                                            <PhonelinkRingTwoToneIcon sx={{ fontSize: "1.3rem" }} />
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={<Typography variant="h6">Phone</Typography>}
                                        />
                                        <ListItemSecondaryAction>
                                            <Typography variant="subtitle2" align="right">
                                                {loading ? (
                                                    <Skeleton variant="text" width={100} />
                                                ) : userDetails?.number ? (
                                                    userDetails?.number
                                                ) : (
                                                    "N/A"
                                                )}
                                            </Typography>
                                        </ListItemSecondaryAction>
                                    </ListItemButton>
                                    <Divider />
                                    {
                                        userDetails.type === 2 &&
                                        <>

                                            <ListItemButton
                                                sx={{ cursor: "default", "&:hover": { background: "#fff" } }}
                                            >
                                                <ListItemIcon>
                                                    <PinDropTwoToneIcon sx={{ fontSize: "1.3rem" }} />
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={<Typography variant="h6">Address</Typography>}
                                                />
                                                <ListItemSecondaryAction>
                                                    <Typography variant="subtitle2" align="right">
                                                        {loading ? (
                                                            <Skeleton variant="text" width={100} />
                                                        ) : userDetails?.address ? (
                                                            userDetails?.address
                                                        ) : (
                                                            "N/A"
                                                        )}
                                                    </Typography>
                                                </ListItemSecondaryAction>
                                            </ListItemButton>
                                            <Divider />
                                        </>
                                    }
                                    {
                                        userDetails.type === 2 &&
                                        <>

                                            <ListItemButton
                                                sx={{ cursor: "default", "&:hover": { background: "#fff" } }}
                                            >
                                                <ListItemIcon>
                                                    <PublicIcon sx={{ fontSize: "1.3rem" }} />
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={
                                                        <Typography variant="h6">Country</Typography>
                                                    }
                                                />
                                                <ListItemSecondaryAction>
                                                    <Typography variant="subtitle2" align="right">
                                                        {loading ? (
                                                            <Skeleton variant="text" width={100} />
                                                        ) : userDetails?.
                                                            country_name
                                                            ? (
                                                                userDetails?.
                                                                    country_name

                                                            ) : (
                                                                ""
                                                            )}
                                                    </Typography>
                                                </ListItemSecondaryAction>
                                            </ListItemButton>
                                            <Divider />
                                        </>
                                    }
                                    {
                                        userDetails.type === 2 &&
                                        <>
                                            <ListItemButton
                                                sx={{ cursor: "default", "&:hover": { background: "#fff" } }}
                                            >
                                                <ListItemIcon>
                                                    <PersonPinCircleIcon sx={{ fontSize: "1.3rem" }} />
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={<Typography variant="h6">State</Typography>}
                                                />
                                                <ListItemSecondaryAction>

                                                    <Typography variant="subtitle2" align="right">
                                                        {loading ? (
                                                            <Skeleton variant="text" width={100} />
                                                        ) : userDetails?.state ? (
                                                            userDetails?.state

                                                        ) : (
                                                            "N/A"
                                                        )}
                                                    </Typography>
                                                </ListItemSecondaryAction>
                                            </ListItemButton>
                                            <Divider />
                                        </>
                                    }
                                    {
                                        userDetails.type === 2 &&
                                        <ListItemButton
                                            sx={{ cursor: "default", "&:hover": { background: "#fff" } }}
                                        >
                                            <ListItemIcon>
                                                <LocationCityIcon sx={{ fontSize: "1.3rem" }} />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary={
                                                    <Typography variant="h6">City</Typography>
                                                }
                                            />
                                            <ListItemSecondaryAction>
                                                <Typography variant="subtitle2" align="right">
                                                    {loading ? (
                                                        <Skeleton variant="text" width={100} />
                                                    ) : userDetails?.city ? (
                                                        userDetails?.city
                                                    ) : (
                                                        "N/A"
                                                    )}
                                                </Typography>
                                            </ListItemSecondaryAction>
                                        </ListItemButton>
                                    }
                                    <Divider />
                                    {
                                        userDetails.type === 2 &&
                                        <>

                                            <ListItemButton
                                                sx={{ cursor: "default", "&:hover": { background: "#fff" } }}
                                            >
                                                <ListItemIcon>
                                                    <SignpostIcon sx={{ fontSize: "1.3rem" }} />
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={
                                                        <Typography variant="h6">Zip</Typography>
                                                    }
                                                />
                                                <ListItemSecondaryAction>
                                                    <Typography variant="subtitle2" align="right">
                                                        {loading ? (
                                                            <Skeleton variant="text" width={100} />
                                                        ) : userDetails?.
                                                            zip
                                                            ? (
                                                                userDetails?.
                                                                    zip

                                                            ) : (
                                                                ""
                                                            )}
                                                    </Typography>
                                                </ListItemSecondaryAction>
                                            </ListItemButton>
                                            <Divider />
                                        </>
                                    }

                                </List>

                            </SubCard>
                        </Grid>

                    </Grid>
                </Grid>
                <Grid item lg={6} xs={12}>
                    <Grid container direction="column" spacing={gridSpacing}>
                        {
                            userDetails.type === 1 &&
                            <Grid item xs={12}>
                                <SubCard
                                    title={
                                        <Typography sx={{ fontSize: "13px", fontWeight: 500 }}>
                                            About Me
                                        </Typography>
                                    }
                                    sx={{
                                        ".MuiCardHeader-root": {
                                            paddingTop: "15px",
                                            paddingBottom: "15px",
                                        },
                                    }}
                                >
                                    <Grid container direction="column" spacing={2}>
                                        <Grid item xs={12}>
                                            <Typography variant="h6">
                                                {loading ? (
                                                    <Skeleton variant="text" width={"100%"} />
                                                ) : userDetails?.about_me ? (
                                                    userDetails?.about_me
                                                ) : (
                                                    "N/A"
                                                )}
                                            </Typography>
                                        </Grid>
                                    </Grid>
                                </SubCard>
                            </Grid>
                        }

                        {
                            userDetails.type === 2 &&
                            <Grid item xs={12}>
                                <SubCard
                                    title={
                                        <Typography sx={{ fontSize: "13px", fontWeight: 500 }}>
                                            Document Verification
                                        </Typography>
                                    }
                                    secondary={
                                        <Typography sx={{ fontSize: "13px", fontWeight: 500, color: "#FF5A17", cursor: "pointer" }} onClick={() => setHistoryOpen(true)}>
                                            History
                                        </Typography>
                                    }
                                    sx={{
                                        ".MuiCardHeader-root": {
                                            paddingTop: "15px",
                                            paddingBottom: "15px",
                                        },
                                    }}
                                >
                                    <Grid item xs={12}>
                                        <Divider sx={{ width: "100%" }} />
                                    </Grid>

                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            marginTop: "8px",
                                            paddingBottom: "10px",
                                        }}
                                    >
                                        <Typography variant="h6">
                                            Document Verification Status:
                                        </Typography>
                                        <Typography
                                            sx={{ paddingLeft: "5px" }}
                                            variant="subtitle2"
                                            component="span"
                                        >
                                            {!loading && userDetails?.document_status == 0 && (
                                                <Chip
                                                    label="Pending"
                                                    size="small"
                                                    sx={{
                                                        background: theme.palette.primary.light + 60,
                                                        color: theme.palette.primary.dark,
                                                    }}
                                                />
                                            )}
                                            {!loading && userDetails?.document_status == 1 && (
                                                <Chip
                                                    label="Approved"
                                                    size="small"
                                                    sx={{
                                                        background: theme.palette.success.light + 60,
                                                        color: theme.palette.success.dark,
                                                    }}
                                                />
                                            )}
                                            {!loading && userDetails?.document_status == 2 && (
                                                <Chip
                                                    label={"Rejected"}
                                                    size="small"
                                                    sx={{
                                                        background: theme.palette.orange.light + 80,
                                                        color: theme.palette.orange.dark,
                                                    }}
                                                />
                                            )}
                                            {!loading && userDetails?.document_status == 3 && (
                                                <Chip
                                                    label={"Document not uploaded"}
                                                    size="small"
                                                    sx={{
                                                        background: theme.palette.orange.light + 80,
                                                        color: theme.palette.orange.dark,
                                                    }}
                                                />
                                            )}
                                            {loading ? <Skeleton variant="text" width={100} /> : null}
                                        </Typography>
                                    </Box>
                                    <Divider sx={{ width: "100%" }} />
                                    {userDetails?.reason && (
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                marginTop: "8px",
                                                paddingBottom: "10px",
                                            }}
                                        >
                                            <Typography variant="h6">
                                                {userDetails?.document_status == 1
                                                    ? "Notes"
                                                    : "Reason For Rejection"}{" "}
                                                :
                                            </Typography>
                                            <Typography
                                                sx={{ paddingLeft: "5px" }}
                                                variant="subtitle2"
                                                component="span"
                                            >
                                                {loading ? (
                                                    <Skeleton variant="text" width={100} />
                                                ) : (
                                                    userDetails?.reason
                                                )}
                                            </Typography>
                                        </Box>
                                    )}
                                    {userDetails?.reason && <Divider sx={{ width: "100%" }} />}
                                    <Box sx={{ marginTop: "8px" }}>
                                        {loading ? (
                                            <Skeleton variant="rectangular" width={"100%"} height={202} />
                                        ) : (

                                            isPDF(userDetails?.document_img) ? (
                                                <Grid container alignItems={"center"}>
                                                    <Grid item xs={2}>
                                                        <FileOpenIcon onClick={() => { handleDocumentClick(userDetails?.document_img) }} style={{ fontSize: '60px', cursor: "pointer" }} />
                                                    </Grid>
                                                    <Grid item xs={10}>
                                                        <Typography >
                                                            <span style={{ cursor: "pointer" }} onClick={() => { handleDocumentClick(userDetails?.document_img) }}>
                                                                {userDetails?.document_img.split("/").pop()}
                                                            </span>

                                                        </Typography>   
                                                    </Grid>
                                                </Grid>

                                            ) : (
                                                <img
                                                    src={userDetails?.document_img}
                                                    onError={imageOnError}
                                                    alt="document"
                                                    width={"auto"}
                                                    height="202px"
                                                    style={{ borderRadius: "6px", maxWidth: "100%",cursor:"pointer" }}
                                                    onClick={() => { handleDocumentClick(userDetails?.document_img) }}
                                                />)
                                        )}
                                        {status != null && (
                                            <TextField
                                                multiline
                                                placeholder={
                                                    status == 1 ? "Add notes here" : "Reason for rejection"
                                                }
                                                fullWidth
                                                rows={3}
                                                value={reason}
                                                onChange={(e) => {
                                                    setError("");
                                                    setReason(e.target.value);
                                                }}
                                                sx={{ marginTop: "10px" }}
                                            />
                                        )}
                                        {status != null && error && (
                                            <FormHelperText
                                                error
                                                id="standard-weight-helper-text-email-login"
                                            >
                                                {error}
                                            </FormHelperText>
                                        )}
                                        {status != null && (
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    justifyContent: "flex-start",
                                                    marginTop: 2.5,
                                                }}
                                            >
                                                <Button
                                                    startIcon={<CancelPresentationIcon />}
                                                    onClick={() => {
                                                        setStatus(null);
                                                        setError("");
                                                        setReason("");
                                                    }}
                                                    variant="outlined"
                                                    sx={{
                                                        fontSize: "13px",
                                                        textTransform: "none",
                                                        marginRight: 2,
                                                        height: "35px",
                                                        width: "100px",
                                                        borderRadius: "10px",

                                                        borderColor: "gray",
                                                        color: "gray",
                                                        "&:hover": {
                                                            borderColor: "darkgray",
                                                        },
                                                    }}
                                                    disabled={submitLoader}
                                                >
                                                    Cancel
                                                </Button>
                                                <Button
                                                    startIcon={<SaveIcon />}
                                                    onClick={handleSave}
                                                    type="submit"
                                                    variant="outlined"
                                                    sx={{
                                                        height: "35px",
                                                        width: "100px",
                                                        borderRadius: "10px",

                                                        color: "white",
                                                        background:
                                                            "#FF5A17",
                                                        fontSize: "13px",
                                                        "&:hover": {
                                                            borderColor: "#AA1923",
                                                            background:
                                                                "#FF5A17",
                                                            color: "white",
                                                        },
                                                        textTransform: "none",
                                                    }}
                                                    disabled={submitLoader}
                                                >
                                                    {submitLoader ? (
                                                        <CircularProgress
                                                            sx={{ color: "#fff" }}
                                                            variant="indeterminate"
                                                            size={26}
                                                        />
                                                    ) : (
                                                        "Save"
                                                    )}
                                                </Button>
                                            </Box>
                                        )}
                                        {(currentDocumentStatus == 0) &&
                                            status == null && (
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        justifyContent: "flex-start",
                                                        marginTop: 2.5,
                                                    }}
                                                >
                                                    <Button
                                                        startIcon={<CommentsDisabledIcon />}
                                                        onClick={() => setStatus(2)}
                                                        variant="outlined"
                                                        sx={{
                                                            fontSize: "13px",
                                                            textTransform: "none",
                                                            marginRight: 2,
                                                            height: "35px",
                                                            width: "100px",
                                                            borderRadius: "10px",

                                                            borderColor: "gray",
                                                            color: "gray",
                                                            "&:hover": {
                                                                borderColor: "darkgray",
                                                            },
                                                        }}
                                                    >
                                                        Reject
                                                    </Button>
                                                    <Button
                                                        startIcon={<TaskIcon />}
                                                        onClick={() => setStatus(1)}
                                                        type="submit"
                                                        variant="outlined"
                                                        sx={{
                                                            height: "35px",
                                                            width: "100px",
                                                            borderRadius: "10px",

                                                            color: "white",
                                                            background:
                                                                "#FF5A17",
                                                            fontSize: "13px",
                                                            "&:hover": {
                                                                background:
                                                                    "#FF5A17",
                                                                color: "white",
                                                            },
                                                            textTransform: "none",
                                                        }}
                                                    >
                                                        {"Approve"}
                                                    </Button>
                                                </Box>
                                            )}
                                    </Box>
                                </SubCard>
                            </Grid>
                        }
                    </Grid>
                </Grid>
                {historyOpen && <ViewDocumentHistory open={historyOpen} onClose={() => setHistoryOpen(false)} id={id} />}

            </Grid>
        </>
    );
};

export default connect(null, { getUserDetails, approveUserDocument })(Profile);
