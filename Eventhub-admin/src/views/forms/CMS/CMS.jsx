import { useEffect, useState } from 'react';
import { Link } from "react-router-dom";

// material-ui
import { Table, TableBody, TableCell, TableHead, CircularProgress, TableRow, Button, Typography, Switch, Box, Divider, Grid, TextField, InputAdornment, IconButton, Pagination, Select, MenuItem, Tooltip, Zoom } from '@mui/material';
import MuiTooltip from "@mui/material/Tooltip";
import EditIcon from '@mui/icons-material/Edit';
import { useTheme } from "@mui/material/styles";
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';

// project imports
import { UserTableLoader3 } from "ui-component/cards/Skeleton/TableLoader";
import MainCard from 'ui-component/cards/MainCard';
import { useDispatch } from "store";
import { openSnackbar } from "store/slices/snackbar";
import { getCMS, cmsChangeStatus } from 'store/slices/blogAction';

// assets
import ClearIcon from '@mui/icons-material/Clear';
import SearchIcon from '@mui/icons-material/Search';
import RestartAltIcon from '@mui/icons-material/RestartAlt';

// third-party
import { connect, useSelector } from "react-redux";
import { StyledTableCell } from 'ui-component/StyledTableCell';

const CMS = (props) => {
  const theme = useTheme();
  const dispatch = useDispatch();

  const { getCMS, cmsChangeStatus } = props;

  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(20);

  const [search, setSearch] = useState("");
  const [searchLoader, setSearchLoader] = useState(false);

  const [rowId, setRowId] = useState('')
  const { loading, all_blogs } = useSelector((state) => state.blog);

  useEffect(() => {
    getCMS(1, rowsPerPage, "")
  }, [rowsPerPage])

  const handleChange = (e, p) => {
    setPage(p);
    getCMS(p, rowsPerPage, search ? search : "")
  };

  const changeStatus = (data) => {
    setRowId(data._id)

    const newData = { status: data.status === 1 ? 2 : 1 };

    const { page } = all_blogs;
    cmsChangeStatus(data._id, newData).then((res) => {
      getCMS(page, rowsPerPage, search ? search : "").then(() => {
        setRowId("")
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
    }).catch((err) => {
      setRowId("")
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
  };

  // ==============================|| Search ||============================== //
  const onFieldKeyPress = (e) => {
    if (e.target.name === "search") {
      if (e.key === "Enter" && e.target.value.length > 0 && e.target.value.trim().length > 0) {
        getCMS(1, rowsPerPage, e.target.value)
      }
    }
  };
  const handleReset = () => {
    if (search !== "" && search.trim()) {
      setSearch("");
      getCMS(1, rowsPerPage, "")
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
      getCMS(1, rowsPerPage, search).then((res) => {
        setSearchLoader(false);
      });
    }
  };

  return (
    <>
      <MainCard
        content={false}
        title={
          <Typography sx={{ color: "#212121", fontSize: "14px" }} variant="h5" >
            CMS
          </Typography>
        }
        secondary={
          <>
            <Link to="/add-cms">
              <Tooltip title="Add Blog" arrow enterDelay={200} leaveDelay={100} TransitionComponent={Zoom}>
                <Button startIcon={<AddOutlinedIcon />} variant="contained" color="secondary" sx={{ mr: "-4px", color: "#fff", float: "right" }}>
                  Add CMS
                </Button>
              </Tooltip>
            </Link>
          </>
        }
      >
        <Divider sx={{ width: "100%" }} />

        {/* Search Filter */}
        <Grid container spacing={2} paddingX={2} paddingY={1} sx={{ borderBottom: "1px solid", borderColor: "#eeeeee" }}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              type="text"
              name="search"
              label={"Search by title"}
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
                            getCMS(1, rowsPerPage, ""); // Call listing API without search if it's not a reset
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

        <Table>
          {/* Table Head */}
          <TableHead>
            <TableRow>
              <StyledTableCell align='left'>Title</StyledTableCell>
              <StyledTableCell align="center" sx={{ width: "8%" }}>Enable/Disable</StyledTableCell>
              <StyledTableCell align="right" sx={{ width: "5%" }}>Actions</StyledTableCell>
            </TableRow>
          </TableHead>

          {/* Table Body */}
          <TableBody>
            {!loading && all_blogs?.docs?.map((each_blog) => (
              <TableRow key={each_blog._id}>

                <TableCell>{each_blog?.page_title ? each_blog?.page_title : "N/A"}</TableCell>

                <TableCell align="center">
                  {rowId === each_blog._id ? <CircularProgress color="inherit" variant="indeterminate" size={26} /> :
                    <Switch
                      checked={each_blog.status === 1 ? true : false}
                      onClick={() => changeStatus(each_blog)}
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

                {/* Actions */}
                <TableCell align="right">
                  <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                    <Link to={`/edit-blog/${each_blog._id}`}>
                      <MuiTooltip title={'Edit Blog'} arrow enterDelay={200} leaveDelay={100} TransitionComponent={Zoom}>
                        <Button
                          variant="contained"
                          color='secondary'
                          size="small"
                          sx={{
                            minWidth: "15px",
                            p: "6px 6px",
                          }}
                        >
                          <EditIcon sx={{ color: "#fff", fontSize: "medium" }} />
                        </Button>
                      </MuiTooltip>
                    </Link>

                  </Box>
                </TableCell>
              </TableRow>
            ))}
            {loading && <UserTableLoader3 rows={10} />}
            {!loading && all_blogs?.docs.length <= 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  <Typography
                    variant="h5"
                    component="h6"
                    sx={{ fontSize: "1rem" }}
                  >
                    No CMS found
                  </Typography>

                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <Grid item xs={12} sx={{ p: 2 }}>
          {!loading && (
            <Grid container justifyContent="space-between" spacing={2}>
              <Grid item>
                <Pagination
                  count={all_blogs?.totalPages}
                  page={page}
                  onChange={handleChange}
                  color='secondary'
                  size="small"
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

export default connect(null, { getCMS, cmsChangeStatus })(CMS);