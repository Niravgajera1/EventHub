import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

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
  Pagination,
  CircularProgress,
  TextField,
  InputAdornment,
  Tooltip,
  Fade,
  Button,
  Switch,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Avatar,
  Chip,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { IconButton } from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';
import SearchIcon from '@mui/icons-material/Search';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import VisibilityIcon from "@mui/icons-material/Visibility";

// project imports
import MainCard from "ui-component/cards/MainCard";
import { useDispatch } from "store";
import { StyledTableCell } from "ui-component/StyledTableCell";
import { UserTableLoader6 } from "ui-component/cards/Skeleton/TableLoader";
import { getUser, userChangeStatus } from "store/slices/userAction";
import { openSnackbar } from "store/slices/snackbar";
// import { AppUsers } from "Helpers/MockData";

// assets

// third-party
import { connect, useSelector } from "react-redux";
import { stubFalse } from "lodash";
// import moment from "moment";

const Index = (props) => {
  const [loadingStates, setLoadingStates] = useState(new Map());

  const dispatch = useDispatch();
  const theme = useTheme();

  const { getUser, userChangeStatus } = props;

  // table header
  const headCells = [
    { id: "UserProfile", numeric: false, disablePadding: false, label: "Profile", align: "left", width: "16%" },
    { id: "Type", numeric: false, disablePadding: false, label: "Type", align: "left", width: "7%" },
    { id: "contact_number", numeric: false, disablePadding: false, label: "Phone Number", align: "left", width: "12%" },
    { id: "Country", numeric: false, disablePadding: false, label: "Country", align: "center", width: "8%" },
    { id: "Signup_request", numeric: false, disablePadding: false, label: "Signup Request", align: "center", width: "15%" },
    { id: "status", numeric: false, disablePadding: false, label: "Enable/Disable", align: "center", width: "8%" },
    { id: "action", numeric: false, disablePadding: false, label: "Action", align: "right", width: "3%" },
  ];

  // const [page, setPage] = useState(1);
  const [page, setPage] = useState(localStorage.getItem('userPage') ? Number(localStorage.getItem('userPage')) : 1);
  const [rowsPerPage, setRowsPerPage] = useState(20);

  const [search, setSearch] = useState("");
  const [searchLoader, setSearchLoader] = useState(false);
  const [initOnLoad,setInitLoad] = useState(false)

  const [userFilterStatus, setUserFilterStatus] = useState("all"); // ""=, 1=active , 2=inactive
  const [userFilterType, setUserFilterType] = useState("all"); // ""=, 1=Individual, 2=Business
  const [userFilterSignUp, setUserFilterSignUp] = useState("all"); // ""=, 1=Individual, 2=Business


  useEffect(() => {
    setInitLoad(true)
    getUser("", page, rowsPerPage, "", "").then((resp)=>{
      setInitLoad(false)
    })
  }, [getUser, rowsPerPage]);

  const alluserList = useSelector((state) => state.user);
  const { userList, loading } = alluserList;

  // ==============================|| Pagination ||============================== //
  const paginationHandle = async (e, p) => {
    setPage(p);
    localStorage.setItem('userPage',p)
    await getUser(
      search,
      p,
      rowsPerPage,
      userFilterType === "all" ? "" : userFilterType,
      userFilterStatus === "all" ? "" : userFilterStatus,
      userFilterSignUp === "all" ? "" : userFilterSignUp
    );
  };

  // ==============================|| Search ||============================== //
  const onFieldKeyPress = (e) => {
    if (e.target.name === "search") {
      if (e.key === "Enter" && e.target.value !== "") {
        localStorage.removeItem('userPage')
        setPage(1)
        getUser(e.target.value, 1, rowsPerPage, userFilterType === "all" ? "" : userFilterType, userFilterStatus === "all" ? "" : userFilterStatus, userFilterSignUp === "all" ? "" : userFilterSignUp);
      }
    }
  };

  const handleSearch = (e) => {
    const { value } = e.target;
    setSearch(value);
    if (value.trim().length < 0 || value === "") {
      handleReset(e);
  }
    
  };
  const handleSearchGo = () => {
    if ((search !== "" && search.trim()) || (userFilterStatus !== "all" || userFilterType !== "all", userFilterSignUp !== "all")) {
      setSearchLoader(true);
      localStorage.removeItem('userPage')
      setPage(1)
      getUser(search, 1, rowsPerPage, userFilterType === "all" ? "" : userFilterType, userFilterStatus === "all" ? "" : userFilterStatus, userFilterSignUp === "all" ? "" : userFilterSignUp).then(() => {
        setSearchLoader(false);
        setPage(1);
      });
    }
  };
  // ==============================|| Reset ||============================== //
  const handleReset = (e) => {
    e.preventDefault();

    if ((search !== "" && search.trim()) || userFilterStatus !== "all" || userFilterType !== "all" || userFilterSignUp !== "all") {
      setSearch("");
      setUserFilterStatus("all");
      setUserFilterType("all");
      setUserFilterSignUp("all");
      localStorage.removeItem('userPage')
      setPage(1)
      getUser("", 1, rowsPerPage);
    }
  };
  // ==============================|| Change Status ||============================== //
  const handleStatusChange = (id, status) => {
    setLoadingStates(prevState => {
      const newState = new Map(prevState);
      newState.set(id, true); // Set loading state to true for the clicked switch
      return newState;
    });
    const newStatus = status === 1 ? 2 : 1;

    userChangeStatus(id, { status: newStatus })
      .then((res) => {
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
        setLoadingStates(prevState => {
          const newState = new Map(prevState);
          newState.set(id, false); // Set loading state to false when done
          return newState;
        });
        getUser(search, page, rowsPerPage, userFilterType === "all" ? "" : userFilterType, userFilterStatus === "all" ? "" : userFilterStatus, userFilterSignUp === "all" ? "" : userFilterSignUp);
      })
      .catch((err) => {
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
        setLoadingStates(prevState => {
          const newState = new Map(prevState);
          newState.set(id, false); // Set loading state to false if there is an error
          return newState;
        });
      })

  };

  const handleFilterStatus = (e) => {
    setUserFilterStatus(e.target.value);
    setPage(1);
    if (e.target.value === "all") {
      localStorage.removeItem('userPage')
      setPage(1)
      getUser(search, 1, rowsPerPage, userFilterType === "all" ? "" : userFilterType, "", userFilterSignUp === "all" ? "" : userFilterSignUp);
    } else {
      localStorage.removeItem('userPage')
      setPage(1)
      getUser(search, 1, rowsPerPage, userFilterType === "all" ? "" : userFilterType, e.target.value, userFilterSignUp === "all" ? "" : userFilterSignUp);
    }
  };

  const handleSignupFilter = (e) => {
    setUserFilterSignUp(e.target.value);
    setPage(1);
    if (e.target.value === "all") {
      localStorage.removeItem('userPage')
      setPage(1)
      getUser(search, 1, rowsPerPage, userFilterType === "all" ? "" : userFilterType, userFilterStatus === "all" ? "" : userFilterStatus, "");
    } else {
      localStorage.removeItem('userPage')
      setPage(1)
      getUser(search, 1, rowsPerPage, userFilterType === "all" ? "" : userFilterType, userFilterStatus === "all" ? "" : userFilterStatus, e.target.value);
    }
  };
  const handleTypeValueChange = (e) => {

    setUserFilterType(e.target.value);
    setPage(1);
    if (e.target.value === "all") {
      localStorage.removeItem('userPage')
      setPage(1)
      getUser(search, 1, rowsPerPage, "", userFilterStatus === "all" ? "" : userFilterStatus, userFilterSignUp === "all" ? "" : userFilterSignUp);
    } else {
      localStorage.removeItem('userPage')
      setPage(1)
      getUser(search, 1, rowsPerPage, e.target.value, userFilterStatus === "all" ? "" : userFilterStatus, userFilterSignUp === "all" ? "" : userFilterSignUp);
    }
  };

  return (
    <>
      <MainCard
        content={false}
        title={
          <Typography sx={{ color: "#212121", fontSize: "14px" }} variant="h5">
            Users
          </Typography>
        }
        secondary=""
      >
        <Paper sx={{ width: "100%" }}>
          <Divider />

          {/* Search Filter */}
          <Grid container spacing={1}   alignItems="center"
                sx={{
                  padding:"10px",
                  justifyContent:"end"
                }}>
           
                <Grid item xs={12} sm={6} md={3} lg={3} sx={{ pr: { md: 1 } }}>
                  <TextField
                    type="text"
                    name="search"
                    label={"Search by name or email or phonenumber"}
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
                                  setSearch("");
                                  getUser("", 1, rowsPerPage); // Call listing API without search if it's not a reset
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
                <Grid item xs={6} sm={6} md={3} lg={2.5} sx={{ pr: { md: 1 } }}>
                  <FormControl fullWidth>
                    <InputLabel id="userFilterGender" color="secondary">
                      Filter by account type
                    </InputLabel>
                    <Select
                      labelId="FilterbyAccountType"
                      label="Filter by account type"
                      name="userFilterGender"
                      value={userFilterType}
                      onChange={(e) => handleTypeValueChange(e)}
                      size="small"
                      color="secondary"
                    >
                      <MenuItem value={"all"}>All</MenuItem>
                      <MenuItem value={1}>Individual</MenuItem>
                      <MenuItem value={2}>Business</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={6} sm={6} md={3} lg={2} sx={{ pr: { md: 1 } }}>
                  <FormControl fullWidth>
                    <InputLabel id="userFilterGender" color="secondary">
                      Filter by status
                    </InputLabel>
                    <Select
                      labelId="FilterbyAccountType"
                      label="Account Type"
                      name="userFilterGender"
                      value={userFilterStatus}
                      onChange={(e) => handleFilterStatus(e)}
                      size="small"
                      color="secondary"
                    >
                      <MenuItem value={"all"}>All</MenuItem>
                      <MenuItem value={1}>Active</MenuItem>
                      <MenuItem value={2}>Inactive</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={6} sm={6} md={3} lg={2} sx={{ pr: { md: 1 } }}>
                  <FormControl fullWidth>
                    <InputLabel id="userFilterGender" color="secondary">
                      Filter by signup request
                    </InputLabel>
                    <Select
                      labelId="Filter by signup request"
                      label="Filter by signup request"
                      name="userFilterGender"
                      value={userFilterSignUp}
                      onChange={(e) => handleSignupFilter(e)}
                      size="small"
                      color="secondary"
                    >
                      document_status
                      <MenuItem value={"all"}>All</MenuItem>
                      <MenuItem value={0}>Pending</MenuItem>
                      <MenuItem value={1}>Approved</MenuItem>
                      <MenuItem value={2}>Rejected</MenuItem>
                      <MenuItem value={3}>Not uploaded</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={6} sm={4} md={3.2} lg={2.5}>
                  <Grid container sx={{
                    justifyContent:"end"
                  }}>
                    <Grid item xs={6} >
                    <Button
                    startIcon={<SearchIcon />}
                    className="search-button"
                    size="small"
                    variant="contained"
                    color="secondary"
                    sx={{
                      cursor: search.trim() !== "" || (userFilterStatus != "all" || userFilterType != "all" || userFilterSignUp != "all" ) ? "pointer" : "not-allowed",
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
                    </Grid>
                    <Grid item xs={6} >
                    <Button
                    startIcon={<RestartAltIcon />}
                    size="small"
                    variant="outlined"
                    color="error"
                    sx={{
                      
                      borderRadius: "7px",
                      padding: "6px 17px",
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
                {userList?.docs?.length > 0 && !initOnLoad ? (
                  userList?.docs?.map((row) => (
                    <TableRow tabIndex={-1} key={row._id}>
                      <TableCell align="left">
                        <Grid container spacing={2} alignItems="center">
                          <Grid item>
                            <Avatar   alt={row?.name} src={row?.profile_pic} />
                          </Grid>
                          <Grid
                            item
                            xs
                            zeroMinWidth
                            style={{ paddingLeft: "5px" }}
                          >

                            <Typography
                              align="left"
                              variant="h6"
                              component="div"
                            >
                              {row?.name ? row?.name : "N/A"}
                            </Typography>

                            <Typography
                              align="left"
                              variant="subtitle2"
                              noWrap
                            >
                              {row?.email}
                            </Typography>
                          </Grid>
                        </Grid>
                      </TableCell>

                      <TableCell align="left">
                        {row?.type === 1 ? "Individual" : "Business"}
                      </TableCell>
                      <TableCell align="left">
                        {row?.country_code ? row?.country_code : "N/A"}{" "}{row?.number ? row?.number : "N/A"}
                      </TableCell>
                      <TableCell align="center">
                        {row?.country_name ? row?.country_name : "N/A"}
                      </TableCell>
                      <TableCell align="center">
                        <Typography

                          variant="subtitle2"
                          component="span"
                        >
                          {!loading && row?.document_status == 0 && row?.type === 2 && (
                            <Chip
                              label="Pending"
                              size="small"
                              sx={{
                                background: theme.palette.primary.light + 60,
                                color: theme.palette.primary.dark,
                              }}
                            />
                          )}
                          {!loading && row?.document_status == 1 && row?.type === 2 && (
                            <Chip
                              label="Approved"
                              size="small"
                              sx={{
                                background: theme.palette.success.light + 60,
                                color: theme.palette.success.dark,
                              }}
                            />
                          )}
                          {!loading && row?.document_status == 2 && row?.type === 2 && (
                            <Chip
                              label={"Rejected"}
                              size="small"
                              sx={{
                                background: theme.palette.orange.light + 80,
                                color: theme.palette.orange.dark,
                              }}
                            />
                          )}
                          {!loading && (row?.document_status == 3) && row?.type === 2 && (
                            <Chip
                              label={"Not Uploaded"}
                              size="small"
                              sx={{
                                background: theme.palette.orange.light + 80,
                                color: theme.palette.orange.dark,
                              }}
                            />
                          )}
                          {
                            row.type === 1 && "-"
                          }
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Box key={row._id} sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
                          <Switch
                            checked={row.status === 1}
                            onChange={() => handleStatusChange(row._id, row.status)}
                            color="primary"
                            disabled={loadingStates.get(row._id)}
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
                          {loadingStates.get(row._id) && (
                            <Box
                              sx={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                backgroundColor: 'rgba(255, 255, 255, 0.6)',
                                borderRadius: '50%',
                                zIndex: 1,
                              }}
                            >
                              <CircularProgress size={24} />
                            </Box>
                          )}
                        </Box>
                      </TableCell>
                      <TableCell
                        align="right"
                        sx={{ pr: "20px", width: "10%" }}
                      >
                        <Grid container justifyContent={"flex-end"} spacing={2}>
                          <Grid item>
                            <Tooltip
                              title={"View User Details"}
                              arrow
                              TransitionComponent={Fade}
                            >
                              <Link
                                to={`/user-details/${row._id}`}
                                rel="noreferrer"
                              >
                                <Button
                                  variant="contained"
                                  color="secondary"
                                  sx={{
                                    minWidth: "15px",
                                    p: "6px 6px",
                                    color: "#fff",
                                  }}
                                >
                                  <VisibilityIcon sx={{ color: "#fff", fontSize: "medium" }} />
                                </Button>
                              </Link>
                            </Tooltip>
                          </Grid>
                        </Grid>
                      </TableCell>
                    </TableRow>
                  ))
                ) : loading || initOnLoad ? (
                  <UserTableLoader6 rows={6} />
                ) : (
                  <TableRow>
                    <TableCell colSpan={12} sx={{ textAlign: "center" }}>
                      <Typography
                        variant="h5"
                        component="h6"
                        sx={{ fontSize: "1rem" }}
                      >
                        No users found
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        {/* Pagination */}
        <Grid item xs={12} sx={{ p: 2 }}>
          {!loading && (
            <Grid container justifyContent="space-between" spacing={2}>

              <Grid item>
                <Pagination
                  count={userList?.totalPages}
                  page={page}
                  onChange={paginationHandle}
                  color="secondary"
                  sx={{
                    "& .MuiPaginationItem-page.Mui-selected": {
                      color: "#fff",
                      minWidth: "30px",
                      height: "28px",
                    },
                  }}
                />
              </Grid>

              <Grid item>
                <Select
                  id="rows"
                  variant="outlined"
                  color="secondary"
                  onChange={(e) => {
                    setPage(1);
                    setRowsPerPage(e.target.value)
                  }}
                  value={rowsPerPage}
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
                    20{" "}Rows
                  </MenuItem>
                  <MenuItem value={30} sx={{ fontSize: "12px" }}>
                    30{" "}Rows
                  </MenuItem>
                  <MenuItem value={50} sx={{ fontSize: "12px" }}>
                    50{" "}Rows
                  </MenuItem>
                </Select>
              </Grid>
            </Grid>
          )}
        </Grid>
      </MainCard>
    </>
  );
};

const mapStateToProps = (state) => ({
  auth: state.auth,
  userList: state.userList,
});
export default connect(mapStateToProps, {
  getUser,
  userChangeStatus,
})(Index);
