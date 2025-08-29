import React, { useEffect } from 'react';

// MUI import
import { Table, MenuItem, Select, Pagination, TableBody, Box, Grid, IconButton, CircularProgress, TableContainer, TextField, TableCell, TableHead, TableRow, Button, Typography, Divider, Tooltip } from '@mui/material';
import SendToMobileIcon from '@mui/icons-material/SendToMobile';
import MuiTooltip from "@mui/material/Tooltip";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AddNotification from './AddNotification';
import SearchIcon from '@mui/icons-material/Search';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import ClearIcon from "@mui/icons-material/Clear";

// Project import
import { UserTableLoader3 } from "ui-component/cards/Skeleton/TableLoader";
import MainCard from 'ui-component/cards/MainCard';
import { getNotification } from "store/slices/notificationAction"
import { StyledTableCell } from 'ui-component/StyledTableCell';

// third-party imports
import { connect, useSelector } from "react-redux";
import { Link } from 'react-router-dom';
import { makeStyles } from "@mui/styles";

const Notification = ({ getNotification }) => {
  const { notificationList } = useSelector((state) => state.notification);

  const [rowsPerPage, setRowsPerPage] = React.useState(20);
  const [loading, setLoading] = React.useState(false);
  const [searchLoading, setSearchLoading] = React.useState(false);
  const [search, setSearch] = React.useState('')
  const [page, setPage] = React.useState(localStorage.getItem('NotificationPage') ? Number(localStorage.getItem('NotificationPage')) : 1);
  const [openDrawer, setOpenDrawer] = React.useState(false);
  const handleDrawerOpen = () => {
    setOpenDrawer((prevState) => !prevState);
  };

  useEffect(() => {
    setLoading(true)
    getNotification(page, rowsPerPage, search).then(() => { setLoading(false) })
  }, [rowsPerPage])

  const onFieldKeyPress = (e, type) => {

    if (e.key === "Enter") {
      localStorage.removeItem("NotificationPage")
      setPage(1)
      setLoading(true)
      getNotification(1, rowsPerPage, search).then(() => { setLoading(false) })
    }

  };

  const handleSearch = () => {
    if (search.trim().length > 0) {
      setLoading(true)
      setSearchLoading(true)
      localStorage.removeItem("NotificationPage")
      setPage(1)
      getNotification(1, rowsPerPage, search).then(() => { setSearchLoading(false); setLoading(false) })
    }
  }
  const handleReset = () => {
    if (search.trim().length > 0) {
      setLoading(true)
      localStorage.removeItem("NotificationPage")
      setPage(1)
      getNotification(1, rowsPerPage, '').then(() => { setLoading(false) })
      setSearch("")
    }


  }

  const handleChange = (e, p) => {
    localStorage.setItem("NotificationPage",p)
    setPage(p);
    setLoading(true);
    getNotification(p, rowsPerPage, search).then((res) => {
      setLoading(false);
    });
  };

  const useStyles = makeStyles(() => ({
    ul: {
      "& .MuiPaginationItem-root": {
        "&.Mui-selected": {
          background: "linear-gradient(88.05deg, #E5444F 0%, #AA1923 101.35%)",
          color: "white",
        },
      },
    },
  }));
  const classes = useStyles();

  const useSelectStyles = makeStyles((theme) => ({
    select: {
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderColor: "#AA1923",
      },
      "&:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: "#AA1923",
      },
    },
  }));

  const classesSelect = useSelectStyles();
  const handleSearchinput = async (event) => {
    const newString = event?.target.value;
    setSearch(newString);
    if (newString.trim().length === 0 || newString === "") {
      handleReset(event);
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
            Notifications
          </Typography>

        }
        secondary={
          <>
            <Tooltip title="Send notification" arrow enterDelay={200} leaveDelay={100} >
              <Button onClick={() => setOpenDrawer((prevState) => !prevState)} startIcon={<SendToMobileIcon />} variant="contained" color="secondary" sx={{
                float: "right",
                fontSize: "14px",
              }}>Send Notification</Button>
            </Tooltip>



          </>
        }
      >
        <Divider sx={{ width: "100%" }} />
        <Grid container spacing={1} paddingX={2} paddingY={1}>

          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              size="small"
              label="Search by title"
              name="search"
              value={search}
              onChange={handleSearchinput}
              onKeyPress={(e) => onFieldKeyPress(e)}
              InputProps={{
                endAdornment: (
                  <IconButton
                    sx={{ display: search ? "" : "none" }}
                    onClick={() => { setSearch(""); handleReset() }}
                  >
                    <ClearIcon />
                  </IconButton>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} lg={3} md={4} sx={{ display: "flex", alignItems: "center" }}>
            <Button
              startIcon={<SearchIcon />}
              variant="contained"
              color="secondary"
              sx={{
                cursor: search.trim().length === 0 ? "not-allowed" : "pointer",
                width: "100px",
                color: 'white',
                fontSize: '14px',
                textTransform: 'none',
                borderRadius: "7px"
              }}
              onClick={handleSearch}
            >
              {searchLoading ? (<CircularProgress color="inherit" variant="indeterminate" size={26} />) : 'Search'}
            </Button>
            <Button
              startIcon={<RestartAltIcon />}
              variant="outlined"

              sx={{
                width: "100px",
                fontSize: '13px',
                textTransform: 'none',
                borderRadius: "7px",
                marginLeft: 1,
                padding: "6px 20px",
                borderColor: 'gray',
                color: 'gray',
                '&:hover': {
                  borderColor: 'darkgray',
                },
              }}
              onClick={handleReset}
            >
              Reset
            </Button>

          </Grid>
        </Grid>
        <Divider sx={{ width: "100%" }} />
        <TableContainer>
          <Table>
            {/* Table Head */}
            <TableHead>
              <TableRow>
                <StyledTableCell sx={{ width: "20%" }}>Title</StyledTableCell>
                <StyledTableCell sx={{ width: "75%" }}>Description</StyledTableCell>
                <StyledTableCell sx={{ width: "5%" }}>Action</StyledTableCell>
              </TableRow>
            </TableHead>

            {/* Table Body */}
            <TableBody>
              {!loading && notificationList?.docs?.map((user) => (
                <TableRow hover sx={{ height: "50px" }} >



                  <TableCell>{user.text}</TableCell>
                  <TableCell>{user.description}</TableCell>
                  <TableCell align="end">
                    <Box sx={{ display: "flex", justifyContent: "flex-end" }}>

                      <MuiTooltip
                        title={
                          'View Notification Details'
                        }
                        arrow
                      >
                        <Link to={`/notification/view/${user._id}`}>
                          <Button
                            variant="contained"
                            color="secondary"
                            size="small"
                            sx={{
                              mr: 1,
                              minWidth: "15px",
                              p: "6px 6px",
                              // borderRadius: "7px",

                            }}

                          >

                            <VisibilityIcon sx={{ color: "#fff", fontSize: "medium" }} />

                          </Button>
                        </Link>
                      </MuiTooltip>
                    </Box>
                  </TableCell>

                </TableRow>
              ))}
              {loading && <UserTableLoader3 rows={10} />}
              {!loading && notificationList?.docs?.length === 0 && (

                <TableRow>
                  <TableCell colSpan={12} sx={{ textAlign: "center" }}>
                    <Typography
                      variant="h5"
                      component="h6"
                      sx={{ fontSize: "1rem" }}
                    >
                      No notification found
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <Grid item xs={12} sx={{ p: 2 }}>
          {!loading && (<Grid container justifyContent="space-between" spacing={2}>
            <Grid item>

              <Pagination
                count={notificationList?.totalPages}
                color='secondary'
                page={page}
                onChange={handleChange}
                size="small"

              />

            </Grid>
            <Grid item>
              <Select
                className={classesSelect.select}
                labelId="demo-simple-select-label"
                id="demo-simple-select-standard"
                variant="outlined"
                onChange={(e) => { setPage(1); setRowsPerPage(e.target.value) }}
                value={rowsPerPage}
                label="Select"
                size="small"
                sx={{
                  fontSize: "12px",
                  "& legend": { display: "none" },
                  "& fieldset": { top: 0 },
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "gray",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "darkgray !important",
                  },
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
                  {" "}
                  20{" "}
                  Rows
                </MenuItem>
                <MenuItem value={30} sx={{ fontSize: "12px" }}>
                  {" "}
                  30{" "}
                  Rows
                </MenuItem>
                <MenuItem value={50} sx={{ fontSize: "12px" }}>
                  {" "}
                  50{" "}
                  Rows
                </MenuItem>
              </Select>
            </Grid>
          </Grid>)}
        </Grid>
      </MainCard>
      {openDrawer && <AddNotification open={openDrawer} handleDrawerOpen={handleDrawerOpen} />}
    </>

  );
};

export default connect(null, { getNotification })(Notification);