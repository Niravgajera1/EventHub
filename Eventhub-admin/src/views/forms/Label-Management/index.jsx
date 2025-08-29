import { useEffect, useState } from "react";

// material-ui
import {
    Button,
    Divider,
    Grid,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Tooltip,
    Typography,
    Fade,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    CircularProgress,
    TextField,
    useMediaQuery,
    FormHelperText,
    Select,
    MenuItem,
    Pagination,
    IconButton,
    InputAdornment
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import DeleteIcon from '@mui/icons-material/Delete';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import AddIcon from "@mui/icons-material/AddBox";



// project imports
import MainCard from "ui-component/cards/MainCard";
import { openSnackbar } from "store/slices/snackbar";
import { useDispatch } from "store";
import { StyledTableCell } from "ui-component/StyledTableCell";
import { getAllLabels, addLabelApi, deleteLabelApi, updateLabelApi } from "store/slices/labelsAction";
import { getAllLanguages } from "store/slices/languageAction";

// assets
import deleteIcon from "assets/images/icons/DeleteImage.svg";
import DoubleScrollbar from 'react-double-scrollbar';


// third-party
import { connect, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import CancelPresentationIcon from '@mui/icons-material/CancelPresentation';
import ClearIcon from '@mui/icons-material/Clear';
import { UserTableLoader5 } from "ui-component/cards/Skeleton/TableLoader";

const Index = (props) => {

    const { getAllLabels, addLabelApi, deleteLabelApi, updateLabelApi, getAllLanguages } = props;

    const dispatch = useDispatch();

    const theme = useTheme();

    const matchDownXs = useMediaQuery(theme.breakpoints.down("sm"));

    const [search, setSearch] = useState("");

    const [searchLoader, setSearchLoader] = useState(false);

    // all the labels values
    const [labelField, setLabelField] = useState([]);

    // Api (2), Mobile (1), Web (0) filter
    const [filter, setFilter] = useState("1");

    const [btnLoading, setBtnLoading] = useState(false); // Add btn loading

    const [btnUpdateLoading, setBtnUpdateLoading] = useState(false); // Edit btn loading

    const [openDeleteBox, setOpenDeleteBox] = useState(false);

    const [boxDeleteData, setBoxDeleteData] = useState({});

    const [confirmDeletBtnLoad, setConfirmDeletBtnLoad] = useState(false);

    const [page, setPage] = useState(1)

    const [limit, setLimit] = useState(20);

    const [updatingStatus, setUpdatingStatus] = useState(false);

    const [updateLabel, setUpdateLabel] = useState("");

    useEffect(() => {
        getAllLabels(1, limit, "", filter).then((res) => {
            setLabelField(res?.data?.result?.docs);
            setPage(res?.data?.result?.page);
        });
        getAllLanguages();
    }, [filter, limit, getAllLabels, getAllLanguages]);

    const allLanguage = useSelector((state) => state.languageReducer);
    const { languages } = allLanguage;
    let ActiveLan = languages && languages.length > 0 ? languages.filter((e) => e.status === 1) : [];
    const allLabel = useSelector((state) => state.labelsReducer);
    const { labels, uiLoading } = allLabel;


    // ==============================|| Add Label ||============================== //
    const formik = useFormik({
        initialValues: { index: "", },
        onSubmit: async (values, { resetForm }) => {
            // console.log("🚀 ~ file: Index.jsx ~ line 68 ~ onSubmit: ~ values", values);
            setBtnLoading(true);

            let newData = {
                index: values.index.trim(),
                type: filter,
            };

            addLabelApi(newData).then((response) => {
                getAllLanguages();
                getAllLabels(page, limit, search, filter).then((res) => {
                    setLabelField(res.data.result.docs);
                    setBtnLoading(false);
                }).catch((err) => {
                    console.log("onSubmit: fetch label ~ err", err);
                    setBtnLoading(false);
                });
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
                resetForm()
            }).catch((err) => {
                setBtnLoading(false);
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
            })
        },
        validationSchema: Yup.object({
            index: Yup.string().trim().required("Label field is required")
                .max(128, 'Label must not exceed 128 characters'),
        })
    });

    // ==============================|| Update Label ||============================== //
    const onLabelChange = (e, _id) => {
        setUpdatingStatus(true);

        let tempLabels = [...labelField];
        tempLabels.forEach((a) => {
            if (a._id === _id) {
                a[e.target.name] = e.target.value.trimStart();
            }
        });

        setLabelField(tempLabels);
        setUpdateLabel(e.target.value);
    };
    const onUpdateLabel = (e) => {
        if (updateLabel.length !== 0 && updatingStatus === true) {
            setBtnUpdateLoading(true);
            updateLabelApi({ labels: labelField, type: filter })
                .then((res) => {
                    getAllLanguages();
                    getAllLabels(page, limit, search, filter).then((res) => {
                        setLabelField(res.data.result.docs);
                        setBtnUpdateLoading(false);
                        setUpdatingStatus(false);
                        setUpdateLabel("");
                    }).catch((err) => {
                        console.log("onSubmit: fetch label ~ err", err);
                        setBtnUpdateLoading(false);
                        setUpdatingStatus(false);
                        setUpdateLabel("");
                    });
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
                    setBtnUpdateLoading(false);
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
        } else if (updateLabel.length === 0 && updatingStatus === true) {
            dispatch(
                openSnackbar({
                    open: true,
                    message: "Label must not be empty",
                    variant: "alert",
                    alert: {
                        color: "error",
                    },
                    transition: "Fade",
                    anchorOrigin: { vertical: "top", horizontal: "right" },
                })
            );
        } else {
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
    };

    // ==============================|| Pagination ||============================== //
    const paginationHandle = (event, value) => {
        setPage(value);
        getAllLabels(value, limit, search, filter).then((res) => {
            setLabelField(res.data.result.docs);
        });
    };

    // ==============================|| Search ||============================== //
    const handleSearch = async (event) => {
        const newString = event?.target.value;
        setSearch(newString);

        if (newString.trim().length === 0 || newString === "") {
            handleReset(event);
        }
    };
    const onFieldKeyPress = (e) => {
        if (e.target.name === "search") {
            if (e.key === "Enter" && e.target.value.length > 0 && e.target.value.trim().length > 0) {
                getAllLabels(1, limit, e.target.value, filter).then((res) => {
                    setLabelField(res.data.result.docs);
                });
            }
        }
    };
    const handleSearchGo = () => {
        if (search !== "" && search.trim().length > 0) {
            setSearchLoader(true);
            getAllLabels(1, limit, search, filter).then((res) => {
                setLabelField(res.data.result.docs);
                setSearchLoader(false);
            });
        }
    };
    const handleReset = () => {
        if (search !== "" && search.trim()) {
            setSearch("");
            getAllLabels(page, limit, "", filter).then((res) => {
                setLabelField(res.data.result.docs);
            });
        }
    };

    // ==============================|| Delete Label ||============================== //
    const handleLabelDelete = (e) => {
        e.preventDefault();
        setConfirmDeletBtnLoad(true);

        if (boxDeleteData) {
            deleteLabelApi(boxDeleteData._id).then((res) => {
                getAllLanguages();
                getAllLabels(page, limit, search, filter).then((res) => {
                    setLabelField(res.data.result.docs);
                    setConfirmDeletBtnLoad(false);
                    setOpenDeleteBox(false);
                    setBoxDeleteData({});
                }).catch((err) => {
                    console.log("onSubmit: fetch label ~ err", err);
                    setConfirmDeletBtnLoad(false);
                    setOpenDeleteBox(false);
                    setBoxDeleteData({});
                });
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
            }).catch((error) => {
                console.log("🚀 ~ handleLabelDelete ~ error:", error?.response?.data?.message)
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
                    <Typography variant="h5" sx={{ fontSize: "14px", color: "#212121" }}>
                        Labels
                    </Typography>
                }
                secondary=""
            >
                <Divider />
                <Grid container spacing={1} paddingX={1} paddingY={1}>
                    <Grid item xs={12} sm={6} md={3} sx={{

                    }}>

                        <TextField
                            type="text"
                            name="search"
                            label={"Search by index"}
                            value={search}
                            fullWidth={matchDownXs ? true : false}
                            onKeyPress={(e) => onFieldKeyPress(e)}
                            onChange={handleSearch}
                            InputProps={{
                                endAdornment: (
                                    <>
                                        <InputAdornment position="end">
                                            {search && (
                                                <IconButton
                                                    onClick={() => {
                                                        setSearch("");
                                                        getAllLabels(1, limit, "", filter)

                                                        // Call listing API without search if it's not a reset
                                                    }}
                                                    size="small"
                                                >
                                                    <ClearIcon />
                                                </IconButton>
                                            )}
                                        </InputAdornment>
                                    </>
                                ),
                            }}
                            sx={{
                                width: "100%",
                                "& .MuiInputLabel-root": {
                                    "&.Mui-focused": { fontSize: '0.875rem', top: "0px" },
                                    fontSize: search.trim().length > 0 ? '0.875rem' : '0.75rem',
                                    top: search.trim().length > 0 ? '0px' : '2px',
                                    paddingTop: "2px",
                                },
                                [theme.breakpoints.down("sm")]: {
                                    // mb:1
                                    width: "100%",
                                    margin: "10px 0px"
                                },
                            }}
                            size="small"
                        />
                    </Grid>

                    <Grid item xs={12} sm={6} md={4} sx={{ display: "flex", alignItems: "center", justifyContent: "start" }}>
                        <Button
                            className="search-button"
                            size="small"
                            variant="contained"
                            color="secondary"
                            sx={{
                                cursor: search.length === 0 ? "not-allowed" : "pointer",
                                height: "38px",
                                width: "110px",
                                borderRadius: "7px",
                                opacity: 1,
                                fontSize: "13px",
                                color: "#ffffff",
                                zIndex: 2,
                                marginRight: "10px",
                                [theme.breakpoints.down("sm")]: {
                                    // mb:1
                                    margin: "0px 10px 10px 0px",

                                },
                            }}
                            onClick={handleSearchGo}
                            disabled={searchLoader}
                        >
                            {searchLoader ? (<CircularProgress sx={{ color: "white" }} variant="indeterminate" size={26} />) : ('Search')}
                        </Button>
                        <Button
                            startIcon={<RestartAltIcon />}
                            size="small"
                            variant="outlined"

                            sx={{
                                borderRadius: '7px',
                                padding: "6px 20px",
                                fontSize: "14px",
                                borderColor: 'gray',
                                color: 'gray',
                                '&:hover': {
                                    borderColor: 'darkgray',
                                },
                                [theme.breakpoints.down("sm")]: {
                                    // mb:1
                                    margin: "0px 0px 10px 0px",

                                },
                            }}
                            onClick={(e) => handleReset(e)}
                        >
                            Reset
                        </Button>
                    </Grid>
                </Grid>


                <Paper sx={{ width: "100%" }}>
                    <Divider />

                    <Grid container spacing={0} sx={{ mt: 2 }}>
                        <form noValidate onSubmit={(e) => formik.handleSubmit(e)} style={{ width: "100%" }}>
                            <Grid item xs={12} sx={{ m: "8px 16px", }}>
                                <Grid container alignItems="center" spacing={2}>

                                    {/* Add Label */}
                                    <Grid item xs={12} sm={6} md={7} sx={{ pt: "0px !important", pb: "7px" }}>
                                        <Grid container >

                                            <Grid item xs={4} sm={4} md={3} alignItems="center"
                                                sx={{
                                                    transform: "translateY(10px)",
                                                    [theme.breakpoints.down("md")]: {
                                                        transform: "translateY(0px)",
                                                    },
                                                }}
                                            >
                                                Enter new label
                                            </Grid>

                                            <Grid item xs={8} sm={8} md={9}>
                                                <TextField
                                                    type="text"
                                                    name="index"
                                                    label={"Label"}
                                                    value={formik.values.index}
                                                    fullWidth={true}
                                                    onChange={formik.handleChange}
                                                    error={formik.touched.index && Boolean(formik.errors.index)}
                                                    sx={{ width: "100%", [theme.breakpoints.down("sm")]: { width: "100%", }, ml: 1 }}
                                                    size="small"
                                                />
                                                {formik.touched.index && formik.errors.index && (
                                                    <FormHelperText error sx={{ ml: 1 }}>
                                                        {formik.errors.index}
                                                    </FormHelperText>
                                                )}
                                            </Grid>
                                        </Grid>
                                    </Grid>

                                    <Grid item xs={6} sm={3} md={3.3} sx={{ pt: "0px !important", pb: "7px" }}>
                                        <Grid container>
                                            <Grid item xs={5} sm={5} md={7}
                                                sx={{
                                                    paddingRight: "10px",
                                                    display: "flex",
                                                    justifyContent: "end",
                                                    transform: "translateY(10px)",
                                                    [theme.breakpoints.down("md")]: {
                                                        transform: "translateY(0px)",
                                                    },
                                                }}
                                            >
                                                Select type
                                            </Grid>

                                            <Grid item xs={7} sm={7} md={5}>
                                                <Select
                                                    fullWidth
                                                    name="align"
                                                    variant="outlined"
                                                    value={filter}
                                                    onChange={(e) => setFilter(e.target.value)}
                                                    size="small"
                                                    label=" "
                                                    type="text"
                                                    sx={{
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
                                                    }}
                                                >
                                                    {/* <MenuItem value={"0"}>Web</MenuItem> */}
                                                    <MenuItem value={"1"}>App</MenuItem>
                                                    <MenuItem value={"0"}>Api</MenuItem>
                                                </Select>
                                            </Grid>
                                        </Grid>
                                    </Grid>

                                    <Grid item xs={6} sm={3} md={1.7} sx={{ display: "flex", justifyContent: "flex-end", mb: "0.625rem", pt: "0px !important", }}>
                                        <Tooltip title="Add Label" arrow enterDelay={200} leaveDelay={100} TransitionComponent={Fade}>
                                            <Button
                                                variant="contained"
                                                color="secondary"
                                                disabled={btnLoading}
                                                type="submit"
                                                startIcon={btnLoading ? null : (<AddIcon />)}
                                                size="small"
                                                sx={{ height: "40px", color: "#ffffff" }}
                                            >
                                                {btnLoading ? (<CircularProgress variant="indeterminate" color="inherit" size={24} />) : ("Add Label")}
                                            </Button>
                                        </Tooltip>
                                    </Grid>

                                    <Divider sx={{ width: "100%" }} />

                                    {/* Edit Label */}
                                    <Grid item xs={6} sm={2} md={2} sx={{ pb: "7px" }}>
                                        <Tooltip title="Update all Label" arrow enterDelay={200} leaveDelay={100} TransitionComponent={Fade}>
                                            <Button
                                                variant="contained"
                                                type="button"
                                                color="secondary"
                                                size="small"
                                                disabled={btnUpdateLoading}
                                                onClick={onUpdateLabel}
                                                sx={{ height: "40px", color: "#ffffff" }}
                                            >
                                                {btnUpdateLoading ? (<CircularProgress variant="indeterminate" color="inherit" size={24} />) : ("Update All Label")}
                                            </Button>
                                        </Tooltip>
                                    </Grid>

                                    <Grid item xs={6} sm={3} md={2.8} sx={{ pb: "7px" }}>
                                        <Grid container>
                                            <Grid item xs={5} sm={5} md={5.5}
                                                sx={{
                                                    paddingRight: "10px",
                                                    display: "flex", justifyContent: "flex-end",
                                                    transform: "translateY(10px)",
                                                    [theme.breakpoints.down("md")]: {
                                                        transform: "translateY(0px)",
                                                    },
                                                }}
                                            >
                                                Select type
                                            </Grid>
                                            <Grid item xs={7} sm={7} md={6.5}>
                                                <Select
                                                    fullWidth
                                                    name="align"
                                                    variant="outlined"
                                                    value={filter}
                                                    onChange={(e) => setFilter(e.target.value)}
                                                    size="small"
                                                    label=" "
                                                    type="text"
                                                    sx={{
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
                                                    }}
                                                >
                                                    {/* <MenuItem value={"0"}>Web</MenuItem> */}
                                                    <MenuItem value={"1"}>App</MenuItem>
                                                    <MenuItem value={"0"}>Api</MenuItem>
                                                </Select>
                                            </Grid>
                                        </Grid>
                                    </Grid>
                                </Grid>
                            </Grid>
                        </form>
                    </Grid>

                    <Grid item xs={12}>
                        <TableContainer>
                            <DoubleScrollbar>
                                <Table sx={{ minWidth: 750 }} aria-label="labels-table">
                                    <TableHead>
                                        {
                                            uiLoading  ? <UserTableLoader5 rows={1} /> : 
                                            <TableRow>
                                            <StyledTableCell align="left" sx={{ width: "5%" }}>Number</StyledTableCell>
                                            <StyledTableCell align="left" sx={{ width: "10%" }}>Index</StyledTableCell>
                                            {ActiveLan.length > 0 ?
                                                ActiveLan?.map((item, index) => (
                                                    <StyledTableCell key={index} align="left" sx={{ textTransform: "capitalize" }}>{item.language_name}</StyledTableCell>
                                                )) : null}
                                            <StyledTableCell align="right" sx={{ width: "5%" }}>Action</StyledTableCell>
                                        </TableRow>
                                        }
                                        
                                    </TableHead>
                                    <TableBody>
                                        {uiLoading === false ? (
                                            <>
                                                {labels?.docs?.length > 0 ? (
                                                    labels?.docs?.map((row, index) => (
                                                        <TableRow tabIndex={-1} key={index}>
                                                            <TableCell align="left">{(page - 1) * limit + (index + 1)}</TableCell>
                                                            <TableCell align="left">{row.index}</TableCell>
                                                            {ActiveLan.length > 0 ?
                                                                ActiveLan?.map((item, index) => (
                                                                    <TableCell key={index} align="left">
                                                                        <TextField
                                                                            fullWidth
                                                                            size="small"
                                                                            type="text"
                                                                            sx={{
                                                                                "& legend": { display: "none" },
                                                                                "& fieldset": { top: 0 },
                                                                                width: "100%",
                                                                                minWidth: "200px",
                                                                                [theme.breakpoints.down("md")]: {
                                                                                    width: "200px",
                                                                                },
                                                                            }}
                                                                            name={item.language_code}
                                                                            placeholder={row.index}
                                                                            value={(row[item.language_code] === undefined || row[item.language_code] === null) ? "" : row[item.language_code]}
                                                                            onChange={(e) => onLabelChange(e, row._id)}
                                                                        />
                                                                    </TableCell>
                                                                )) : null}
                                                            <TableCell align="right">
                                                                <Grid item>
                                                                    <Tooltip title="Delete Label" arrow enterDelay={200} leaveDelay={100} TransitionComponent={Fade}>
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
                                                                </Grid>
                                                            </TableCell>
                                                        </TableRow>
                                                    ))) : (
                                                    <TableRow>
                                                        <TableCell colSpan={12} sx={{ textAlign: 'center' }}>
                                                            <Typography variant='h5' component='h6'>No labels found</Typography>
                                                        </TableCell>
                                                    </TableRow>
                                                )}
                                            </>
                                        ) : uiLoading ? (
                                            <UserTableLoader5 rows={10} />
                                        ) : (
                                            <TableRow>
                                                <TableCell colSpan={12} sx={{ textAlign: 'center' }}>
                                                    <Typography variant='h5' component='h6'>No labels found</Typography>
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </DoubleScrollbar>
                        </TableContainer>
                    </Grid>

                    {/* // ==============================|| Pagination ||============================== // */}
                    <Grid item xs={12} sx={{ p: 1 }}>
                        <Grid container justifyContent="space-between" alignItems={"center"} spacing={2}>
                            <Grid item>
                                {!uiLoading && (
                                    <Pagination
                                        count={labels.totalPages}
                                        page={page}
                                        onChange={paginationHandle}
                                        color="secondary"
                                        sx={{ "& .MuiPaginationItem-page.Mui-selected": { color: "#fff", minWidth: '30px', height: '28px', } }}
                                    />
                                )}
                            </Grid>
                            <Grid item>
                                <Select
                                    labelId="demo-simple-select-label"
                                    id="demo-simple-select-standard"
                                    variant="outlined"
                                    onChange={(e) => setLimit(e.target.value)}
                                    value={limit}
                                    label="Select"
                                    size="small"
                                    sx={{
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
                                    }}
                                >
                                    <MenuItem value={20}>20{" "}Rows</MenuItem>
                                    <MenuItem value={30}>30{" "}Rows</MenuItem>
                                    <MenuItem value={50}>50{" "}Rows</MenuItem>
                                </Select>
                            </Grid>

                        </Grid>
                    </Grid>

                    {/* // ==============================|| Delete Dialog Box ||============================== // */}
                    <Dialog
                        open={openDeleteBox}
                        onClose={() => {
                            setOpenDeleteBox(false);
                            setBoxDeleteData({})
                        }}
                        aria-labelledby="delete-dialog-title"
                        aria-describedby="delete-dialog-description"
                        sx={{ "& .MuiDialog-paper": { paddingTop: "6px", minWidth: "375px" } }}
                    >
                        <DialogTitle id="delete-dialog-title" sx={{ p: "10px" }} align="center">
                            <img src={deleteIcon} alt="delete" />
                        </DialogTitle>

                        <DialogContent sx={{ pt: 2, pb: "6px" }}>
                            <DialogContentText id="delete-dialog-description" align="left" sx={{ fontSize: "16px" }}>
                                <Typography variant="body2" component="p">
                                    Are you sure you want to delete label ?
                                    <br />
                                    <Typography variant="inherit" component={"span"} sx={{ fontWeight: 600 }}>{boxDeleteData?.index}</Typography>
                                </Typography>
                            </DialogContentText>
                        </DialogContent>

                        <DialogActions sx={{ justifyContent: "center", pb: "12px" }}>
                            <Button
                                startIcon={<CancelPresentationIcon />}
                                variant="outlined"
                                onClick={() => {
                                    setOpenDeleteBox(false);
                                    setBoxDeleteData({});
                                }}
                                sx={{
                                    borderRadius: "7px", borderColor: 'gray',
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
                                onClick={(e) => handleLabelDelete(e)}
                                sx={{ borderRadius: "7px", color: "#ffffff" }}
                                disabled={confirmDeletBtnLoad}
                            >
                                {confirmDeletBtnLoad === true ? (<CircularProgress size={24} color='inherit' variant="indeterminate" />) : "Delete"}
                            </Button>
                        </DialogActions>
                    </Dialog>

                </Paper>
            </MainCard>
        </>
    )
}

const mapStateToProps = (state) => ({
    auth: state.auth,
});
export default connect(mapStateToProps, {
    getAllLabels,
    addLabelApi,
    deleteLabelApi,
    updateLabelApi,
    getAllLanguages
})(Index)