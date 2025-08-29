import { useEffect, useState } from "react";
import PropTypes from 'prop-types';
import { useNavigate } from "react-router-dom";

// material-ui
import {
    Grid,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Divider,
    Typography,
    CircularProgress,
    TextField,
    InputAdornment,
    Tooltip,
    Fade,
    Button,
    Switch,
    Zoom,
    IconButton
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import EditIcon from '@mui/icons-material/Edit';

// project imports
import { flattenCategories } from "utils/categoryUtils";
import MainCard from "ui-component/cards/MainCard";
import { useDispatch } from "store";
import { StyledTableCell } from "ui-component/StyledTableCell";
import { UserTableLoader3 } from "ui-component/cards/Skeleton/TableLoader";
import { openSnackbar } from "store/slices/snackbar";
import { changeCategoryStatus, getAllCategory } from "store/slices/categoryAction";

// assets
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import ClearIcon from '@mui/icons-material/Clear';
import SearchIcon from '@mui/icons-material/Search';
import RestartAltIcon from '@mui/icons-material/RestartAlt';

// third-party
import { connect, useSelector } from "react-redux";

const Index = props => {

    const dispatch = useDispatch();
    const theme = useTheme();
    const navigate = useNavigate();
    const default_langage = process.env.REACT_APP_DEFAULT_LANGUAGE?.toLocaleLowerCase() || "en";
    const { getAllCategory, changeCategoryStatus } = props;
    const [search, setSearch] = useState("");
    const [searchLoader, setSearchLoader] = useState(false);
    const [rowId, setRowId] = useState('')
    const [page, setPage] = useState(1);
    const limit = 20;
    const allCategory = useSelector((state) => state.categoryReducer);
    const { all_category, uiLoading } = allCategory;
    const [flattenedCategories, setFlattenedCategories] = useState([]);

    useEffect(() => {
        getAllCategory("", default_langage);
    }, [getAllCategory]);

    useEffect(() => {
        if (all_category && all_category.length > 0) {
            const flattened = flattenCategories(all_category);
            setFlattenedCategories(flattened); // Update state with flattened categories
        }
        else {
            setFlattenedCategories([])
        }
    }, [all_category]);

    // Items for Table head
    const headCells = [
        { id: "category", numeric: true, disablePadding: false, align: "left", label: "Category" },
        { id: "status", numeric: true, disablePadding: false, align: "center", label: "Enable/Disable", width: "8%" },
        { id: "action", numeric: true, disablePadding: false, align: "right", label: "Action", width: "5%" },
    ];

    // ==============================|| Search ||============================== //
    const onFieldKeyPress = (e) => {
        if (e.target.name === "search") {
            if (e.key === "Enter" && e.target.value.length > 0 && e.target.value.trim().length > 0) {
                getAllCategory(e.target.value, default_langage).then((res) => {
                    setPage(res.data.result.page);
                });
            }
        }
    };
    const handleReset = () => {
        if (search !== "" && search.trim()) {
            setSearch("");
            getAllCategory("", default_langage);
        }
    };
    const handleSearch = async (event) => {
        const newString = event?.target.value;
        setSearch(newString);

            if (newString.trim().length === 0 || newString === "") {
                handleReset(event);
            }
    };
    const handleSearchGo = () => {
        if (search !== "" && search.trim().length > 0) {
            setSearchLoader(true);
            getAllCategory(search, default_langage).then((res) => {
                setPage(res?.data?.result?.page);
                setSearchLoader(false);
            });
        }
    };

    // ==============================|| Change Status ||============================== //
    const handleStatusChange = (id, status) => {
        setRowId(id)

        const newStatus = status === 1 ? 2 : 1;

        changeCategoryStatus(id, newStatus).then((response) => {
            getAllCategory(search, default_langage).then((res) => {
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
                setRowId("")
            });
        }).catch((err) => {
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
            setRowId("")
        });
    };

    return (
        <>
            <MainCard
                title={
                    <Typography sx={{ color: "#212121", fontSize: "14px" }} variant="h5">
                        Categories
                    </Typography>
                }
                content={false}
                secondary={
                    <>
                        <Grid item>
                            <Tooltip title="Add Category" arrow enterDelay={200} leaveDelay={100} TransitionComponent={Zoom}>
                                <Button variant="contained" color="secondary" startIcon={<AddOutlinedIcon />} sx={{ mr: "-4px", color: "#fff", float: "right" }} onClick={() => navigate("/categories/add-category")}>
                                    Add Category
                                </Button>
                            </Tooltip>
                        </Grid>
                    </>
                }
            >
                <Paper sx={{ width: "100%" }}>
                    <Divider />

                    {/* Search Filter */}
                    <Grid container spacing={2} paddingX={2} paddingY={1}>
                        <Grid item xs={12} sm={6} md={3}>
                            <TextField
                                type="text"
                                name="search"
                                label={"Search by category name"}
                                value={search}
                                onKeyPress={(e) => onFieldKeyPress(e)}
                                onChange={(e) => handleSearch(e)}
                                InputProps={{
                                    endAdornment: (
                                        <>
                                            <InputAdornment position="end">
                                                {search && (
                                                    <IconButton
                                                        onClick={() => {
                                                            setSearch(""); // Clear the search value
                                                            getAllCategory("", default_langage); // Call listing API without search if it's not a reset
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
                                fullWidth
                                size="small"
                                color="secondary"
                            />
                        </Grid>
                        <Grid item xs={12} sm={6} md={3} lg={4}>
                            <Button
                                startIcon={<SearchIcon />}
                                className="search-button"
                                size="small"
                                variant="contained"
                                color="secondary"
                                sx={{
                                    cursor: search.length === 0 ? "not-allowed" : "pointer",
                                    height: "38px",
                                    borderRadius: "7px",
                                    opacity: 1,
                                    fontSize: "14px",
                                    color: "#ffffff",
                                    zIndex: 2,
                                }}
                                onClick={handleSearchGo}
                                disabled={searchLoader}
                            >
                                {searchLoader ? (<CircularProgress sx={{ color: "white" }} variant="indeterminate" size={26} />) : ("Search")}
                            </Button>
                            <Button
                                startIcon={<RestartAltIcon />}
                                size="small"
                                variant="outlined"
                                sx={{
                                    ml: 1,
                                    borderRadius: "7px",
                                    padding: "6px 20px",
                                    fontSize: "14px",
                                    borderColor: 'gray',
                                    color: 'gray',
                                    '&:hover': { borderColor: 'gray' }
                                }}
                                onClick={(e) => handleReset(e)}
                            >
                                Reset
                            </Button>
                        </Grid>
                    </Grid>

                    {/* Listing Table */}
                    <TableContainer>
                        <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle">
                            <TableHead>
                                <TableRow>
                                    {headCells.map((headCell, index) => (
                                        <StyledTableCell
                                            key={headCell.id}
                                            align={headCell.align}
                                            padding={headCell.disablePadding ? "none" : "normal"}
                                            width={headCell.width ? headCell.width : "auto"}
                                        >
                                            {headCell.label}
                                        </StyledTableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {uiLoading === false && flattenedCategories?.length > 0 ? (
                                    flattenedCategories?.map((row) => {

                                        return (
                                            <TableRow tabIndex={-1} key={row._id}>
                                                <TableCell
                                                    align="left"
                                                    sx={{ fontWeight: !row.parent ? "bold" : "normal" }}
                                                >
                                                    {/* {row.name ? row.name : "N/A"} */}
                                                    {row.category_name ? `${row.category_name}` : "- N/A"}
                                                </TableCell>

                                                <TableCell align="center">
                                                    {rowId === row._id ? <CircularProgress color="inherit" variant="indeterminate" size={28} /> :
                                                        <Switch
                                                            checked={row.status === 1 ? true : false}
                                                            onClick={() => handleStatusChange(row._id, row.status)}
                                                            sx={{
                                                                color: theme.palette.success.dark,
                                                                "& .Mui-checked": {
                                                                    color: `${theme.palette.success.dark} !important`,
                                                                },
                                                                "& .Mui-checked+.MuiSwitch-track": {
                                                                    bgcolor: `${theme.palette.success.light} !important`,
                                                                },
                                                            }}
                                                        />
                                                    }
                                                </TableCell>

                                                <TableCell align="right" sx={{ pr: "20px" }}>
                                                    <Grid container justifyContent={"flex-end"} spacing={2}>
                                                        <Grid item>
                                                            <Tooltip title={"Edit Category"} arrow TransitionComponent={Fade}>
                                                                <Button
                                                                    variant="contained"
                                                                    color="secondary"
                                                                    sx={{
                                                                        minWidth: "15px",
                                                                        p: "6px 6px",
                                                                        color: "#fff",
                                                                    }}
                                                                    onClick={(e) => {
                                                                        e.preventDefault();
                                                                        navigate(`/categories/update-category/${row._id}`)
                                                                    }}
                                                                >
                                                                    <EditIcon sx={{ color: "#fff", fontSize: "medium" }} />
                                                                </Button>
                                                            </Tooltip>
                                                        </Grid>
                                                    </Grid>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })
                                ) : uiLoading ? (
                                    <UserTableLoader3 rows={6} />
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={12} sx={{ textAlign: "center" }}>
                                            <Typography variant="h5" component="h6" sx={{ fontSize: "1rem" }}>
                                                No categories found
                                            </Typography>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>

            </MainCard>
        </>
    )
}

Index.propTypes = {
    changeCategoryStatus: PropTypes.func,
    getAllCategory: PropTypes.func,
}

export default connect(null, { changeCategoryStatus, getAllCategory })(Index)