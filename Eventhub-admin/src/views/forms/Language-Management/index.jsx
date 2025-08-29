import { useEffect, useState } from "react";

// material-ui
import {
    Button,
    Divider,
    Grid,
    Paper,
    Switch,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Tooltip,
    Typography,
    Zoom,
    Fade,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    CircularProgress
} from "@mui/material";

// project imports
import MainCard from "ui-component/cards/MainCard";
import { UserTableLoader8 } from "ui-component/cards/Skeleton/TableLoader";
import { openSnackbar } from "store/slices/snackbar";
import { useDispatch } from "store";
import { StyledTableCell } from "ui-component/StyledTableCell";
import AddEditLanguageForm from "./AddEditLanguageForm";
import { getAllLanguages, changeLanguageStatusApi, deleteLanguageApi } from "store/slices/languageAction";

// assets
import AddIcon from "@mui/icons-material/AddBox";
import deleteIcon from "assets/images/icons/DeleteImage.svg";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

// third-party
import { connect, useSelector } from "react-redux";
import CancelPresentationIcon from '@mui/icons-material/CancelPresentation';
// heading for table head
const headCells = [
    {
        id: "no",
        numeric: false,
        disablePadding: false,
        label: "No.",
        align: "left"
    },
    {
        id: "country_image",
        numeric: false,
        disablePadding: false,
        label: "Country Image",
        align: "left"
    },
    {
        id: "language_name",
        numeric: false,
        disablePadding: false,
        label: "Language Name",
        align: "left"
    },
    {
        id: "language_code",
        numeric: false,
        disablePadding: false,
        label: "Language Code",
        align: "left"
    },
    {
        id: "default",
        numeric: false,
        disablePadding: false,
        label: "Default",
        align: "left"
    },
    {
        id: "alignment",
        numeric: false,
        disablePadding: false,
        label: "Alignment",
        align: "left"
    },
    {
        id: "Enable/Disable",
        numeric: false,
        disablePadding: false,
        label: "Enable/Disable",
        align: "right"
    },
    {
        id: "actions",
        numeric: false,
        disablePadding: false,
        label: "Actions",
        align: "right"
    }
]

// ===========================|| LANGUAGE MANAGEMENT ||=========================== //
const Index = (props) => {

    const DEFAULT_LANGUAGE = process.env.REACT_APP_DEFAULT_LANGUAGE;
    const dispatch = useDispatch();
    const { getAllLanguages, changeLanguageStatusApi, deleteLanguageApi } = props;
    const [addEditStatus, setAddEditStatus] = useState(false); // true = edit, false = add
    const [editData, setEditData] = useState({});
    const [openDeleteBox, setOpenDeleteBox] = useState(false);
    const [boxDeleteData, setBoxDeleteData] = useState({});
    const [confirmDeletBtnLoad, setConfirmDeletBtnLoad] = useState(false);
    const [openDrawer, setOpenDrawer] = useState(false);
    const allLanguage = useSelector((state) => state?.languageReducer);
    const { languages, uiLoading } = allLanguage;

    useEffect(() => {
        getAllLanguages();
    }, [getAllLanguages]);

    const handleDrawerOpen = () => {

        setOpenDrawer(true);
    };
    const handleDrawerClose = () => {
        setOpenDrawer(false);
        setEditData({})
    };



    // ==============================|| Status Change ||============================== //
    const handleStatusChange = async (id, status) => {
        const newStatus = status === 1 ? 2 : 1;

        changeLanguageStatusApi(id, newStatus).then((response) => {
            getAllLanguages().then((res) => {
                dispatch(
                    openSnackbar({
                        open: true,
                        message: response.data.message,
                        variant: "alert",
                        alert: {
                            color: "success",
                        },
                        transition: "Fade",
                        anchorOrigin: { vertical: "top", horizontal: "right" },
                    })
                );
            });
        }).catch((error) => {
            console.log("🚀 ~ changeLanguageStatusApi ~ error:", error?.response?.data?.message)
            dispatch(
                openSnackbar({
                    open: true,
                    message: error?.response?.data?.message,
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

    // ==============================|| Delete Language ||============================== //
    const handleLanguageDelete = async (e) => {
        e.preventDefault();
        setConfirmDeletBtnLoad(true);

        if (boxDeleteData) {
            deleteLanguageApi(boxDeleteData._id).then((response) => {
                dispatch(
                    openSnackbar({
                        open: true,
                        message: response.data.message,
                        variant: "alert",
                        alert: {
                            color: "success",
                        },
                        transition: "Fade",
                        anchorOrigin: { vertical: "top", horizontal: "right" },
                    })
                );
                getAllLanguages().then((res) => {
                    setConfirmDeletBtnLoad(false);
                    setOpenDeleteBox(false);
                    setBoxDeleteData({});
                }).catch((err) => {
                    console.log(err, "err after detele & fetch language");
                    setConfirmDeletBtnLoad(false);
                    setOpenDeleteBox(false);
                    setBoxDeleteData({});
                });
            }).catch((error) => {
                console.log("🚀 ~ handleLanguageDelete ~ error:", error?.response?.data?.message)
                dispatch(
                    openSnackbar({
                        open: true,
                        message: error?.response?.data?.message,
                        variant: "alert",
                        alert: {
                            color: "error",
                        },
                        transition: "Fade",
                        anchorOrigin: { vertical: "top", horizontal: "right" },
                    })
                );
                setConfirmDeletBtnLoad(false);
            });
        } else {
            console.log(boxDeleteData, "boxDeleteData")
            dispatch(
                openSnackbar({
                    open: true,
                    message: "Something went wrong! Please try again.",
                    variant: "alert",
                    alert: {
                        color: "error",
                    },
                    transition: "Fade",
                    anchorOrigin: { vertical: "top", horizontal: "right" },
                })
            );
            setConfirmDeletBtnLoad(false);
        }
    }

    return (
        <>
            <MainCard
                content={false}
                title={
                    <Typography sx={{ fontSize: "14px", color: "#212121" }} variant="h5">
                        Languages
                    </Typography>
                }
                secondary={
                    <>
                        <Grid item>
                            <Tooltip title="Add Language" arrow enterDelay={200} leaveDelay={100} TransitionComponent={Zoom}>
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    sx={{ mr: "-4px", color: "#fff", float: "right" }}
                                    startIcon={<AddIcon />}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleDrawerOpen();
                                        setAddEditStatus(false);
                                    }}
                                >
                                    Add Language
                                </Button>
                            </Tooltip>
                        </Grid>
                    </>
                }
            >
                <Paper sx={{ width: "100%" }}>
                    <Divider />

                    {/* Listing table */}
                    <TableContainer>
                        <Table sx={{ minWidth: 750 }} aria-labelledby="language-table">
                            <TableHead>
                                <TableRow>
                                    {headCells.map((headCell) => (
                                        <StyledTableCell
                                            key={headCell.id}
                                            align={headCell.align}
                                            padding={headCell.disablePadding ? "none" : "default"}
                                            width={headCell.width ? headCell.width : "auto"}
                                        >
                                            {headCell.label}
                                        </StyledTableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {uiLoading === false && languages.length > 0 ? (
                                    languages.map((row, index) => (
                                        <TableRow tabIndex={-1} key={index}>
                                            <TableCell align="left">{index + 1}</TableCell>
                                            {row.image ? (
                                                <TableCell align="left"><img src={row.image} alt={row.language_name} height={"50"} /></TableCell>
                                            ) : (
                                                <TableCell align="left">N/A</TableCell>
                                            )}
                                            <TableCell align="left">{row.language_name}</TableCell>
                                            <TableCell align="left">{row.language_code}</TableCell>
                                            <TableCell align="left">{row.default === 1 ? "Yes" : "No"}</TableCell>
                                            <TableCell align="left">{row.align}</TableCell>
                                            <TableCell align="right" sx={{ pr: row.language_code === DEFAULT_LANGUAGE ? "1.5rem" : "" }}>
                                                {row.language_code === DEFAULT_LANGUAGE ? (
                                                    "N/A"
                                                ) : (
                                                    <Switch
                                                        checked={row.status === 1 ? true : false}
                                                        onClick={() => handleStatusChange(row._id, row.status)}
                                                        color="success"
                                                        inputProps={{ "aria-label": "primary checkbox" }}
                                                    />
                                                )}
                                            </TableCell>
                                            <TableCell align="right">
                                                <Grid container justifyContent={"flex-end"} sx={{ gap: row.language_code === DEFAULT_LANGUAGE ? 0 : 1 }}>
                                                    <Grid item>
                                                        <Tooltip title="Edit Language" arrow enterDelay={200} leaveDelay={100} TransitionComponent={Fade}>
                                                            <Button
                                                                variant="contained"
                                                                color="secondary"
                                                                sx={{ color: "#ffffff", minWidth: "20px", p: "6px", }}
                                                                onClick={(e) => {
                                                                    e.preventDefault();
                                                                    handleDrawerOpen();
                                                                    setAddEditStatus(true);
                                                                    setEditData(row);
                                                                }}
                                                            >
                                                                {/* <IconPencil stroke={1.5} size="1.25rem" /> */}
                                                                <EditIcon sx={{ color: "#fff", fontSize: "medium" }} />
                                                            </Button>
                                                        </Tooltip>
                                                    </Grid>
                                                    <Grid item>
                                                        {row.language_code === DEFAULT_LANGUAGE ? (
                                                            null
                                                        ) : (
                                                            <Tooltip title="Delete Language" arrow enterDelay={200} leaveDelay={100} TransitionComponent={Fade}>
                                                                <Button
                                                                    variant="contained"
                                                                    color="secondary"
                                                                    sx={{ color: "#ffffff", minWidth: "15px", p: "6px", }}
                                                                    size="small"
                                                                    onClick={() => {
                                                                        setOpenDeleteBox(true);
                                                                        setBoxDeleteData(row);
                                                                    }}
                                                                >
                                                                    <DeleteIcon sx={{ color: "#fff", fontSize: "medium" }} />
                                                                </Button>
                                                            </Tooltip>
                                                        )}
                                                    </Grid>
                                                </Grid>
                                            </TableCell>
                                        </TableRow>
                                    ))) : uiLoading ? (
                                        <UserTableLoader8 rows={5} />
                                    ) : (
                                    <TableRow>
                                        <TableCell colSpan={8} align="center">
                                            <Typography variant="h5" component={"h6"} sx={{ fontSize: "1rem" }} align="center">
                                                No Language Found
                                            </Typography>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>
            </MainCard>

            {/* // ==============================|| Delete Dialog Box ||============================== // */}
            <Dialog
                open={openDeleteBox}
                onClose={() => {
                    setOpenDeleteBox(false);
                    setBoxDeleteData({});
                }}
                aria-labelledby="delete-dialog-title"
                aria-describedby="delete-dialog-description"
                fullWidth
                maxWidth="xs"
                sx={{ "& .MuiDialog-paper": { borderRadius: "10px", paddingTop: "6px", maxWidth: "400px", } }}
            >
                <DialogTitle id="delete-dialog-title" sx={{ p: "10px" }} align="center">
                    <img src={deleteIcon} alt="delete" />
                </DialogTitle>

                <DialogContent sx={{ pt: 2, pb: "6px" }}>
                    <DialogContentText id="delete-dialog-description" align="center" sx={{ fontSize: "16px" }}>
                        <Typography variant="body2" component="p">
                            Are you sure you want to delete <Typography variant="inherit" component={"span"} sx={{ fontWeight: 600 }}>{boxDeleteData?.language_name}</Typography> language?
                        </Typography>
                    </DialogContentText>
                </DialogContent>

                <DialogActions sx={{ justifyContent: "center", pb: "12px" }}>
                    <Button
                        startIcon={<CancelPresentationIcon />}
                        variant="outlined"
                        color="secondary"
                        onClick={() => {
                            setOpenDeleteBox(false);
                            setBoxDeleteData({});
                        }}
                        sx={{
                            borderColor: 'gray',
                            color: 'gray',
                            '&:hover': {
                                borderColor: 'darkgray',
                            },
                        }}

                        disabled={confirmDeletBtnLoad}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        color="secondary"
                        onClick={(e) => handleLanguageDelete(e)}
                        sx={{ color: "#ffffff" }}
                        disabled={confirmDeletBtnLoad}
                    >
                        {confirmDeletBtnLoad === true ? (<CircularProgress size={24} color='inherit' variant="indeterminate" />) : "Delete"}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* // ==============================|| Add Edit Language Dialog Box ||============================== // */}
            {openDrawer && (
                <AddEditLanguageForm
                    open={openDrawer}
                    addEditStatus={addEditStatus}
                    editData={editData}
                    handleDrawerClose={handleDrawerClose}
                    close={() => {
                        setAddEditStatus(false);
                        setEditData({});
                    }}
                    confirmClose={() => {
                        setOpenDrawer(false);
                        setAddEditStatus(false);
                        setEditData({});
                        getAllLanguages();
                    }}
                />
            )}
        </>
    )
}

const mapStateToProps = (state) => ({
    auth: state.auth,
});
export default connect(mapStateToProps, {
    getAllLanguages,
    changeLanguageStatusApi,
    deleteLanguageApi
})(Index);