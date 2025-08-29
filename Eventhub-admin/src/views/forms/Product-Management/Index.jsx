import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { IconButton } from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';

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
  Autocomplete,
  Avatar,
  Box
} from "@mui/material";

// project imports
import MainCard from "ui-component/cards/MainCard";
import { useDispatch } from "store";
import { StyledTableCell } from "ui-component/StyledTableCell";
import { UserTableLoader5 } from "ui-component/cards/Skeleton/TableLoader";
import { extractHierarchy } from "utils/categoryUtils";
import { getAllProduct, changeProductStatus } from "store/slices/productAction";
import { getCategoryDropdownData } from "store/slices/categoryAction";
import { openSnackbar } from "store/slices/snackbar";

// assets
import { IconEye } from "@tabler/icons";

// third-party
import { connect, useSelector } from "react-redux";
import { getUserDropdown } from "store/slices/userAction";

const Index = (props) => {
  // console.log("Product Index ~ props:", props)

  const dispatch = useDispatch();
  const [page, setPage] = useState(localStorage.getItem('productPage') ? Number(localStorage.getItem('productPage')) : 1);
  const [search, setSearch] = useState("");
  const [searchLoader, setSearchLoader] = useState(false);
  const [limit, setLimit] = useState(20);
  const [filterStatus, setFilterStatus] = useState("all");
  const [categoryArr, setCategoryArr] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState();
  const [UserFilter, setUserFilter] = useState();
  const [UserArr, setUserArr] = useState([]);
  const [loadingStates, setLoadingStates] = useState(new Map());
  const [skipEffect, setSkipEffect] = useState(false);
  const { getAllProduct, changeProductStatus, getCategoryDropdownData, getUserDropdown } = props;

  // head cell for table  head
  const headCells = [
    { id: "Product name", numeric: false, disablePadding: false, label: "Product Name", align: "left", width: "30%", },
    { id: "price ", numeric: false, disablePadding: false, label: "Price", align: "left", width: "10%", },
    { id: "Category ", numeric: false, disablePadding: false, label: "Category", align: "left", width: "8%" },
    { id: "User", numeric: false, disablePadding: false, label: "User", align: "left", width: "20%" },
    { id: "status", numeric: false, disablePadding: false, label: "Status", align: "right", width: "8%", },
    { id: "action", numeric: false, disablePadding: false, label: "Action", align: "right", width: "8%", },
  ];

  // FETCH ALL THE PRODUCT
  useEffect(() => {

    getCategoryDropdownData().then((res) => {
      // console.log("res:", res);
      let activeCategoryResult = extractHierarchy(res?.data?.result);
      activeCategoryResult = activeCategoryResult?.map((item) => ({ id: item?.id, label: item?.category_name }));
      // console.log("🚀 ~ getCategoryDropdownData ~ activeTeamMemberResult:", activeCategoryResult)
      setCategoryArr(activeCategoryResult);
    });

  }, [getAllProduct]);

  const allProduct = useSelector((state) => state.productReducer) || [];
  const { all_products, uiLoading } = allProduct;

  // ==============================|| Search ||============================== //
  const onFieldKeyPress = (e) => {
    if (e.target.name === "search") {
      if (e.key === "Enter" && e.target.value !== "") {
        localStorage.removeItem("productPage")
        setPage(1)
        getAllProduct(
          1,
          limit,
          e.target.value,
          filterStatus === "all" ? "" : filterStatus,
          categoryFilter && categoryFilter ? categoryFilter.id : "",

        ).then((res) => {

        });
      }
    }
  };


  useEffect(() => {
    if (!skipEffect && search === "") {

      fetchListingData(page, limit, filterStatus, categoryFilter);
    }

    // Reset skipEffect after useEffect is executed
    setSkipEffect(false);
  }, [search]);

const [initload,setInitLoad] = useState(false)
  // Define your fetch function
  const fetchListingData = useCallback((page, limit, filterStatus, categoryFilter) => {
    setInitLoad(true)
    getAllProduct(
      page,
      limit,
      "", // Empty search
      filterStatus === "all" ? "" : filterStatus,
      categoryFilter && categoryFilter ? categoryFilter.id : "",
      UserFilter ? UserFilter.id : ""
    ).then((resp)=>{
      setInitLoad(false)
    })
  });

  const handleSearch = (e) => {
    const { value } = e.target;
    setSearch(value);

    if ((value === "" || value.trim() === "") && !categoryFilter && filterStatus !== "all") {
      handleReset(e);
    }
  };
  const handleSearchGo = () => {
    if (search !== "" && search.trim()) {
      setSearchLoader(true);
      localStorage.removeItem("productPage")
      setPage(1)
      getAllProduct(
        1,
        limit,
        search,
        filterStatus === "all" ? "" : filterStatus,
        categoryFilter && categoryFilter ? categoryFilter.id : ""

      ).then(() => {
        setSearchLoader(false);
      }).then((res) => {
    
      });
    }
  };

  const handleReset = (e) => {
    e.preventDefault();

    if (search === "" && !categoryFilter && filterStatus === "all" && !UserFilter) {
      return; // Skip API call
    }
    setSkipEffect(true);
    setSearch("");
    setFilterStatus("all");
    setCategoryFilter(null);
    setUserFilter(null)

    localStorage.removeItem("productPage")
    setPage(1)
    getAllProduct(1, limit, "", "", "", "").then((res) => {
      // setPage(res?.data?.result?.page);
    });
  };

  // ==============================|| Change Status ||============================== //
  const handleStatusChange = (id, status) => {
    setLoadingStates(prevState => {
      const newState = new Map(prevState);
      console.log(newState, "newState");
      newState.set(id, true); // Set loading state to true for the clicked switch
      return newState;
    });
    const newStatus = status === 1 ? 2 : 1;

    changeProductStatus(id, newStatus).then((res) => {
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

      getAllProduct(
        page,
        limit,
        search,
        filterStatus === "all" ? "" : filterStatus,
        categoryFilter && categoryFilter ? categoryFilter.id : "",
        UserFilter ? UserFilter.id : ""
      ).then((res) => {
        setPage(res?.data?.result?.page);
        setLoadingStates(prevState => {
          const newState = new Map(prevState);
          newState.set(id, false); // Set loading state to false when done
          return newState;
        });
      });
    }).catch((error) => {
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
      setLoadingStates(prevState => {
        const newState = new Map(prevState);
        newState.set(id, false); // Set loading state to false if there is an error
        return newState;
      });
    });
  };
  useEffect(() => {
    getUserDropdown().then(async (res) => {

      let result = res?.map((s) => {
        return {
          label: s.name,
          id: s._id
        }
      })
      setUserArr(result)
    }).catch((err) => {
      dispatch(
        openSnackbar({
          open: true,
          message: err?.response?.data?.message,
          variant: "alert",
          alert: {
            color: "error",
          },
          transition: "Fade",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        })
      );
    })
  }, [])

  // ==============================|| Pagination ||============================== //
  const paginationHandle = async (e, p) => {
    setPage(p);
    localStorage.setItem("productPage",p)
    await getAllProduct(
      p,
      limit,
      search,
      filterStatus === "all" ? "" : filterStatus,
      categoryFilter && categoryFilter ? categoryFilter.id : "",
      UserFilter ? UserFilter.id : ""
    ).then((res) => {
      setPage(res?.data?.result?.page);
    });
  };
  useEffect(() => {
    getAllProduct(
      page,
      limit,
      search,
      filterStatus === "all" ? "" : filterStatus,
      categoryFilter && categoryFilter ? categoryFilter.id : "",
      UserFilter ? UserFilter.id : ""
    )
  }, [limit])

  // ==============================|| Filter by Stock Status ||============================== //
  const handleStatusFilter = async (e) => {
    setFilterStatus(e.target.value);
    setPage(1)
    localStorage.removeItem("productPage")
    getAllProduct(
      1,
      limit,
      search,
      e.target.value === "all" ? "" : e.target.value,
      categoryFilter ? categoryFilter.id : "",
      UserFilter ? UserFilter.id : ""
    ).then((res) => {

    });
  };

  // ==============================|| Filter by Category ||============================== //
  const handleFilterChange = async (event, newValue, reason) => {
    setPage(1)
    if (reason === "clear") {
      setCategoryFilter(null);
      localStorage.removeItem("productPage")
      setPage(1)
      getAllProduct(
        1,
        limit,
        search,
        filterStatus === "all" ? "" : filterStatus,
        "",
        UserFilter ? UserFilter.id : ""
      ).then((res) => {

      });
    } else {
      setCategoryFilter(newValue);
      localStorage.removeItem("productPage")
      setPage(1)
      getAllProduct(
        1,
        limit,
        search,
        filterStatus === "all" ? "" : filterStatus,
        newValue ? newValue.id : "",
        UserFilter ? UserFilter.id : ""
      ).then((res) => {

      });
    }
  };
  // ==============================|| Filter by User ||============================== //

  const handleUserFilterChange = async (event, newValue, reason) => {
    setPage(1)
    if (reason === "clear") {
      setUserFilter(null);
      localStorage.removeItem("productPage")
      setPage(1)
      getAllProduct(
        1,
        limit,
        search,
        filterStatus === "all" ? "" : filterStatus,
        categoryFilter ? categoryFilter.id : "",
        ""
      ).then((res) => {

      });
    } else {
      setUserFilter(newValue);
      localStorage.removeItem("productPage")
      setPage(1)
      getAllProduct(
        1,
        limit,
        search,
        filterStatus === "all" ? "" : filterStatus,
        categoryFilter ? categoryFilter.id : "",
        newValue ? newValue.id : ""
      ).then((res) => {

      });
    }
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
            Products
          </Typography>
        }
      >
        <Paper sx={{ width: "100%" }}>
          <Divider />

          {/* Search Filter */}
          <Grid container spacing={0.5}>
            <Grid item xs={12} sx={{ m: 1.5 }}>
              <Grid container alignItems="center" sx={{ gap: { xs: "10px", md: "0px" }, justifyContent: { xs: "flex-end", md: "" } }}>
                <Grid item xs={5} sm={3} md={2.5} lg={2.5} sx={{ pr: { md: 1 } }}>
                  <FormControl fullWidth>
                    <Autocomplete
                      id="UserFilter"
                      name="UserFilter"
                      options={UserArr}
                      value={UserFilter || null}
                      onChange={(event, newValue, reason) => handleUserFilterChange(event, newValue, reason)}
                      blurOnSelect
                      clearOnBlur
                      fullWidth
                      size="small"
                      color="secondary"
                      sx={{
                        "&.MuiFormControl-root": {
                          "& .MuiOutlinedInput-root": {
                            padding: "8px",
                          }
                        }
                      }}
                      getOptionLabel={(option) => option.label}
                      renderInput={(params) =>
                        <TextField
                          {...params}
                          label="Filter By User"
                          fullWidth
                        />
                      }
                    />
                  </FormControl>
                </Grid>
                <Grid item xs={5} sm={3} md={2.5} lg={2.5} sx={{ pr: { md: 1 } }}>
                  <FormControl fullWidth>
                    <Autocomplete
                      id="categoryFilter"
                      name="categoryFilter"
                      options={categoryArr}
                      value={categoryFilter || null}
                      onChange={(event, newValue, reason) => handleFilterChange(event, newValue, reason)}
                      blurOnSelect
                      clearOnBlur
                      fullWidth
                      size="small"
                      color="secondary"
                      sx={{
                        "&.MuiFormControl-root": {
                          "& .MuiOutlinedInput-root": {
                            padding: "8px",
                          }
                        }
                      }}
                      getOptionLabel={(option) => option.label}
                      renderInput={(params) =>
                        <TextField
                          {...params}
                          label="Filter By Category"
                          fullWidth
                        />
                      }
                    />
                  </FormControl>
                </Grid>
                <Grid item xs={5} sm={2} md={2.5} lg={1.5} sx={{ pr: { md: 1 } }}>
                  <FormControl fullWidth>
                    <InputLabel id="status" color="secondary">Filter by status</InputLabel>
                    <Select
                      labelId="status"
                      label="Filter by status"
                      name="status"
                      value={filterStatus}
                      onChange={(e) => handleStatusFilter(e)}
                      size="small"
                      color="secondary"
                    >
                      <MenuItem value={"all"}>All</MenuItem>
                      <MenuItem value={1}>Active</MenuItem>
                      <MenuItem value={2}>Inactive</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item lg={4.5} sx={{ pr: { md: 1 } }}>
                  <TextField
                    type="text"
                    name="search"
                    label={"Search By Product Name"}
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
                                }}
                                size="small"
                              >
                                <ClearIcon />
                              </IconButton>
                            )}
                            <Button
                              className="search-button"
                              size="small"
                              variant="contained"
                              color="secondary"
                              sx={{
                                cursor: (search.trim() != "" || filterStatus != "all" || UserFilter || categoryFilter) ? "pointer" : "not-allowed",
                                height: "38px",
                                width: "110px",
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
                          </InputAdornment>
                        </>
                      ),
                    }}
                    sx={{
                      float: "right",
                      "& .MuiOutlinedInput-root": { pr: 0 },
                      "& .MuiInputLabel-root": {
                        "&.Mui-focused": { fontSize: '0.875rem', top: "0px" },
                        fontSize: search.trim().length > 0 ? '0.875rem' : '0.75rem',
                        top: search.trim().length > 0 ? '0px' : '2px'
                      },
                      width: "100%"
                    }}
                    size="small"
                    color="secondary"
                  />
                </Grid>
                <Grid item xs={2} sm={1} md={1.5} lg={1}>
                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    sx={{
                      width: "100%",
                      borderRadius: "10px",
                      padding: "6px 20px",
                      fontSize: "14px",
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
                {uiLoading === false && initload === false && all_products?.docs?.length > 0 ? (
                  all_products?.docs?.map((row) => (
                    <TableRow tabIndex={-1} key={row._id}>
                      <TableCell align="left">
                        <Grid item display="flex" alignItems="center" >
                          {row?.image && row?.image !== "" ? (
                            <img src={row?.image} alt={row?.name} height={"30px"} width={"30px"} style={{ marginRight: "12px" }} />
                          ) : (
                            <Avatar alt={row?.name ? row?.name : row?.name} src={row?.name} sx={{ width: 30, height: 30, mr: "0.875rem", }} />
                          )}
                          {row?.name ? row?.name : "N/A"}
                        </Grid>
                      </TableCell>
                      <TableCell align="left">
                        {row.price ? row.price : "N/A"}
                      </TableCell>
                      <TableCell align="left">
                        {row?.category_name ? row?.category_name : "N/A"}
                      </TableCell>
                      <TableCell align="left">
                        <Grid container spacing={2} alignItems="center">
                          <Grid item>
                            <Avatar alt={row?.name} src={row?.user_profile_pic} />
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
                              {row?.user_name ? row?.user_name : "N/A"}
                            </Typography>

                            <Typography
                              align="left"
                              variant="subtitle2"
                              noWrap
                            >
                              {row?.user_email}
                            </Typography>
                          </Grid>
                        </Grid>
                      </TableCell>
                      <TableCell align="right">


                        <Box key={row._id} sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
                          <Switch
                            checked={row.status === 1 ? true : false}
                            onChange={() => handleStatusChange(row._id, row.status)}
                            color="success"
                            disabled={loadingStates.get(row._id)} // Disable the switch if it is loading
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
                      <TableCell align="right" sx={{ pr: "16px" }}>
                        <Grid container justifyContent={"flex-end"} spacing={2} direction="row">
                          <Grid item>
                            <Tooltip title={"View Product Details"} arrow TransitionComponent={Fade}>
                              <Link to={`/products/details/${row._id}`} rel="noreferrer">
                                <Button
                                  variant="contained"
                                  color="secondary"
                                  sx={{ minWidth: "20px", p: "5px", color: "#fff", }}
                                >
                                  <IconEye stroke={1.5} size="1.25rem" />
                                </Button>
                              </Link>
                            </Tooltip>
                          </Grid>
                        </Grid>
                      </TableCell>
                    </TableRow>
                  ))
                ) : uiLoading || initload  ? (
                  <UserTableLoader5 rows={6} />
                ) : (
                  <TableRow>
                    <TableCell colSpan={12} sx={{ textAlign: "center" }}>
                      <Typography
                        variant="h5"
                        component="h6"
                        sx={{ fontSize: "1rem" }}
                      >
                        No products found
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        {/* Pagination */}
        <Grid item xs={12} sx={{ p: 1 }}>
          <Grid container justifyContent="space-between" spacing={2}>
            <Grid item>
              {!uiLoading && (
                <Pagination
                  count={all_products?.totalPages}
                  page={page}
                  onChange={paginationHandle}
                  color="secondary"
                  sx={{ "& .MuiPaginationItem-page.Mui-selected": { color: "#fff", minWidth: "30px", height: "28px", } }}
                />
              )}
            </Grid>
            <Grid item>
              <Select
                id="rows"
                variant="outlined"
                color="secondary"
                onChange={(e) => {
                  setPage(1);
                  setLimit(e.target.value)
                }}
                value={limit}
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
        </Grid>
      </MainCard>
    </>
  );
};

const mapStateToProps = (state) => ({
  auth: state.auth,
});

export default connect(mapStateToProps, {
  getAllProduct,
  changeProductStatus,
  getCategoryDropdownData,
  getUserDropdown
})(Index);
