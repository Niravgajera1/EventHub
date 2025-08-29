import PropTypes from "prop-types";
import React, { useEffect } from "react";

// material-ui
import { useTheme } from "@mui/material/styles";
import {
  Box,
  Select,
  Pagination,
  Collapse,
  Grid,
  Avatar,
  CircularProgress,
  TextField,
  MenuItem,
  Button,
  IconButton,
  Table,
  Chip,
  TableBody,
  Divider,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { UserTableLoader7 } from "ui-component/cards/Skeleton/TableLoader";
import MainCard from "ui-component/cards/MainCard";
import SubCard from "ui-component/cards/SubCard";
import "rsuite/dist/rsuite.min.css"; // or 'rsuite/dist/rsuite.min.css'
import { DateRangePicker } from "rsuite";
import ClearIcon from "@mui/icons-material/Clear";
import { startOfDay, endOfDay, subDays, format,isAfter } from "date-fns";
import { makeStyles } from "@mui/styles";
import SearchIcon from "@mui/icons-material/Search";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { getSubscriptionHistory } from "store/slices/subscriptionAction";
import { connect, useSelector } from "react-redux";
import moment from "moment";

function Row({ row }) {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <TableRow hover sx={{ "& > *": { borderBottom: "unset" } }}>
        <TableCell sx={{ width: "4%" }}>
          <IconButton
            aria-label="expand row"
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell component="th" scope="row" sx={{ pl: 0 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item>
              <Avatar
                alt={row?.first_name}
                src={
                  row.profile_picture
                }
              />
            </Grid>
            <Grid item xs zeroMinWidth style={{ paddingLeft: "5px" }}>
              <Typography align="left" variant="h6" component="div">
                {row?.first_name} {row?.last_name}
              </Typography>

              <Typography align="left" variant="subtitle2" noWrap>
                {row?.email}
              </Typography>
            </Grid>
          </Grid>
        </TableCell>
        <TableCell>{row?.user_name}</TableCell>
        {/* Name */}
        <TableCell>
          {row.phone_number ? row.phone_number : "N/A"}
        </TableCell>

        {/* Email */}
        <TableCell>
          {row?.date_of_birth
            ? moment(row?.date_of_birth).format("DD/MM/YYYY")
            : "N/A"}
        </TableCell>

        <TableCell align="center" sx={{ width: "15%" }}>
          {" "}
          {row.subscriptions[0]?.plan_type == 1 && (
            <Chip
              label="Paid"
              size="small"
              sx={{
                background: theme.palette.success.dark,
                color: "#fff",
                fontSize: "12px",
              }}
            />
          )}
         {row.subscriptions[0]?.plan_type == '2' && (
                                                                    <>
                                                                <Chip
              label="Paid"
              size="small"
              sx={{
                background: theme.palette.success.dark,
                color: "#fff",
                fontSize: "12px",
              }}
            />
                                        
                                                               
                                                                  </>
                                                                  )}
          {row.subscriptions[0]?.plan_type == "0" && (
            <>
              <Chip
                label={"Free"}
                size="small"
                sx={{
                  background:
                    "linear-gradient(88.05deg, #E5444F 0%, #AA1923 101.35%)",
                  color: "#fff",
                  fontSize: "12px",
                }}
              />
            </>
          )}{" "}
        </TableCell>
        <TableCell sx={{ width: "9%" }}>
          {row.gender
            ? row.gender: "N/A"}
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={8}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            {open && (
              <Box sx={{ margin: 1 }}>
                <TableContainer>
                  <SubCard
                    sx={{
                      bgcolor:
                        theme.palette.mode === "dark" ? "dark.800" : "grey.50",
                      mb: 2,
                    }}
                    title="Subscription History"
                    content={false}
                  >
                    <Table size="small" aria-label="purchases">
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ width: "22%" }}>
                            Start Date
                          </TableCell>
                          <TableCell sx={{ width: "22%" }}>
                            Expiry Date
                          </TableCell>
                          <TableCell sx={{ width: "16%" }}>Type</TableCell>
                          <TableCell align="center" sx={{ width: "24%" }}>
                            Amount
                          </TableCell>
                          <TableCell align="left" sx={{ width: "6%" }}>
                            Status
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {row.subscriptions?.map((historyRow) => (
                          <TableRow hover key={historyRow.historyRow}>
                            <TableCell>
                              {historyRow.start_date
                                ? moment(historyRow.start_date).format(
                                    "DD/MM/YYYY"
                                  )
                                : "N/A"}
                            </TableCell>
                            <TableCell>
                            
                                    {!isNaN(new Date(historyRow.end_date).getTime()) ? moment(historyRow.end_date).format("DD/MM/YYYY") :historyRow.end_date
                                                        
                                                       }
                            </TableCell>
                            <TableCell>
                              {" "}
                              {historyRow.plan_type == 1 && (
                                <Chip
                                  label="Paid"
                                  size="small"
                                  sx={{
                                    background: theme.palette.success.dark,
                                    color: "#fff",
                                    fontSize: "12px",
                                  }}
                                />
                              )}
                                 {historyRow.plan_type == "2" && (
                                <>
                              <Chip
                                  label="Paid"
                                  size="small"
                                  sx={{
                                    background: theme.palette.success.dark,
                                    color: "#fff",
                                    fontSize: "12px",
                                  }}
                                />
                                </>
                              )}
                              {historyRow.plan_type == "0" && (
                                <>
                                  <Chip
                                    label={"Free"}
                                    size="small"
                                    sx={{
                                      background:
                                        "linear-gradient(88.05deg, #E5444F 0%, #AA1923 101.35%)",
                                      color: "#fff",
                                      fontSize: "12px",
                                    }}
                                  />
                                </>
                              )}
                            </TableCell>
                            <TableCell align="center">
                              {historyRow.price}
                            </TableCell>
                            {/* Actions */}
                            <TableCell align="end">
                              {historyRow.status == "1" && (
                                <Chip
                                  label="Active"
                                  size="small"
                                  sx={{
                                    background:
                                      theme.palette.success.light + 60,
                                    color: theme.palette.success.dark,
                                  }}
                                />
                              )}
                              {historyRow.status == "2" && (
                                <>
                                  <Chip
                                    label={"Inactive"}
                                    size="small"
                                    sx={{
                                      background:
                                        theme.palette.orange.light + 80,
                                      color: theme.palette.orange.dark,
                                    }}
                                  />
                                </>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </SubCard>
                </TableContainer>
              </Box>
            )}
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

Row.propTypes = {
  row: PropTypes.object,
};

// ==============================|| TABLE - COLLAPSIBLE ||============================== //

function TableCollapsible({ getSubscriptionHistory }) {
  const { subscriptionHistory } = useSelector((state) => state.subscription);
  const [date, setDate] = React.useState(null);
  const [rowsPerPage, setRowsPerPage] = React.useState(20);
  const [page, setPage] = React.useState(1);
  const [filterType, setFilterType] = React.useState("All");
  const [searchLoading, setSearchLoading] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  let start_date;
  let end_date;
  if (date == null) {
    start_date = "";
    end_date = "";
  } else {
    start_date = date
      ? format(new Date(date[0]), "yyyy-MM-dd")
      : format(new Date(), "yyyy-MM-dd");
    end_date = date
      ? format(new Date(date[1]), "yyyy-MM-dd")
      : format(new Date(), "yyyy-MM-dd");
  }

  useEffect(() => {
    setLoading(true);
    setPage(1)
    getSubscriptionHistory(
      1,
      rowsPerPage,
      search,
      filterType == "All" ? "" : filterType,
      "",
      start_date,
      end_date
    ).then(() => {
      setLoading(false);
    });
  }, [rowsPerPage, filterType, date]);

  const handleChange = (e, p) => {
    setPage(p);
    setLoading(true);
    getSubscriptionHistory(
      p,
      rowsPerPage,
      search,
      filterType == "All" ? "" : filterType,
      "",
      start_date,
      end_date
    ).then((res) => {
      setLoading(false);
    });
  };

  const onFieldKeyPress = (e, type) => {
    if (e.key === "Enter") {
      setLoading(true);
      getSubscriptionHistory(
        1,
        rowsPerPage,
        search,
        filterType == "All" ? "" : filterType,
        "",
        start_date,
        end_date
      ).then(() => {
        setLoading(false);
      });
    }
  };

  const handleSearch = () => {
    if (search) {
      setLoading(true);
      setSearchLoading(true);
      getSubscriptionHistory(
        1,
        rowsPerPage,
        search,
        filterType == "All" ? "" : filterType,
        "",
        start_date,
        end_date
      ).then(() => {
        setSearchLoading(false);
        setLoading(false);
      });
    }
  };
  const handleClear = () => {
    setLoading(true);
    setPage(1)
    getSubscriptionHistory(
      1,
      rowsPerPage,
      "",
      filterType == "All" ? "" : filterType,
      "",
      start_date,
      end_date
    ).then(() => {
      setLoading(false);
    });
  };
  const handleReset = () => {
    setLoading(true);
    setPage(1)
    getSubscriptionHistory(1, rowsPerPage, "", "", "", "", "").then(() => {
      setLoading(false);
    });
    setFilterType("All");
    setSearch("");
    setDate(null);
  };

  const Ranges = [
    {
      label: "Today",
      value: [startOfDay(new Date()), endOfDay(new Date())],
    },
    {
      label: "1 Week",
      value: [startOfDay(subDays(new Date(), 6)), endOfDay(new Date())],
    },
    {
      label: "1 Month",
      value: [startOfDay(subDays(new Date(), 30)), endOfDay(new Date())],
    },
    {
      label: "6 Month",
      value: [startOfDay(subDays(new Date(), 180)), endOfDay(new Date())],
    },
    {
      label: "1 Year",
      value: [startOfDay(subDays(new Date(), 365)), endOfDay(new Date())],
    },
  ];

  const CalendarDate = (data) => {
    setDate(data);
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
  return (
    <MainCard
      content={false}
      title={
        <Typography
          sx={{ color: "#212121", fontSize: "14px", fontWeight: 600 }}
          variant="h5"
        >
          Subscription History
        </Typography>
      }
    >
      <Divider sx={{ width: "100%" }} />
      <Grid item xs={12} sx={{ paddingX: 2, paddingY: 1 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <DateRangePicker
              className=" input d-inline custom-date-range-picker"
              placeholder={"Filter by date range"}
              ranges={Ranges}
              format={"dd/MM/yyyy"}
              character={"-to-"}
              block
              cleanable={true}
              onOk={CalendarDate}
              onChange={CalendarDate}
              // defaultValue={date}
              size="lg"
              style={{ width: "100%" }}
              value={date}
                disabledDate={(date) => isAfter(date, new Date())}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              label={"Filter by subscription type"}
              size="small"
              InputProps={{
                endAdornment: (
                  <IconButton
                    sx={{ display: filterType != "All" ? "" : "none", mr: 0.7 }}
                    onClick={(e) => setFilterType("All")}
                  >
                    <ClearIcon />
                  </IconButton>
                ),
              }}
            >
              <MenuItem value={"All"}>All</MenuItem>
              <MenuItem value={0}>Free</MenuItem>
              <MenuItem value={1}>Paid</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={3.5}>
            <TextField
              fullWidth
              size="small"
              label="Search by name or email or username"
              name="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyPress={(e) => onFieldKeyPress(e)}
              InputProps={{
                endAdornment: (
                  <IconButton
                    sx={{ display: search ? "" : "none" }}
                    onClick={() => {
                      setSearch("");
                      handleClear();
                    }}
                  >
                    <ClearIcon />
                  </IconButton>
                ),
              }}
            />
          </Grid>
          <Grid
            item
            xs={12}
            sm={6}
            md={2.5}
            sx={{ display: "flex", alignItems: "center" }}
          >
            <Button
              startIcon={<SearchIcon />}
              variant="outlined"
              sx={{
                width: "100px",
                borderRadius: "10px",

                color: "white",
                background:
                  "linear-gradient(88.05deg, #E5444F 0%, #AA1923 101.35%)",
                fontSize: "13px",
                "&:hover": {
                  backgroundColor:
                    "linear-gradient(88.05deg, #E5444F 0%, #AA1923 101.35%)",
                  color: "white",
                },
                textTransform: "none",
              }}
              onClick={handleSearch}
            >
              {searchLoading ? (
                <CircularProgress
                  color="inherit"
                  variant="indeterminate"
                  size={26}
                />
              ) : (
                "Search"
              )}
            </Button>
            <Button
              startIcon={<RestartAltIcon />}
              variant="outlined"
              sx={{
                width: "100px",
                fontSize: "13px",
                textTransform: "none",

                marginLeft: 1,
                borderRadius: "10px",

                borderColor: "gray",
                color: "gray",
                "&:hover": {
                  borderColor: "darkgray",
                },
              }}
              onClick={handleReset}
            >
              Reset
            </Button>
          </Grid>
        </Grid>
      </Grid>
      <Divider sx={{ width: "100%" }} />
      {/* table */}
      <TableContainer>
        <Table aria-label="collapsible table">
          <TableHead>
            <TableRow>
              <TableCell />
              <TableCell sx={{ pl: 0 }}>User Profile</TableCell>
              <TableCell>Username</TableCell>
              <TableCell>Phone Number</TableCell>
              <TableCell>Date of Birth</TableCell>
              <TableCell align="center">Active Subscription</TableCell>

              <TableCell>Gender</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {!loading &&
              subscriptionHistory?.docs?.map((row) => (
                <Row key={row.name} row={row} />
              ))}

            {loading && <UserTableLoader7 rows={10} />}
            {!loading && subscriptionHistory?.docs?.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No subscription history found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <Grid item xs={12} sx={{ p: 2 }}>
        {
          <Grid container justifyContent="space-between" spacing={2}>
            <Grid item>
              <Pagination
                count={subscriptionHistory?.totalPages}
                color="primary"
                page={page}
                onChange={handleChange}
                size="small"
                classes={{ ul: classes.ul }}
              />
            </Grid>
            <Grid item>
              <Select
                className={classesSelect.select}
                labelId="demo-simple-select-label"
                id="demo-simple-select-standard"
                variant="outlined"
                onChange={(e) => {
                  setPage(1);
                  setRowsPerPage(e.target.value);
                }}
                value={rowsPerPage}
                label="Select"
                size="small"
                sx={{
                  fontSize: "12px",
                  "& legend": { display: "none" },
                  "& fieldset": { top: 0 },
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#AA1923",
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
                  20 Rows
                </MenuItem>
                <MenuItem value={30} sx={{ fontSize: "12px" }}>
                  {" "}
                  30 Rows
                </MenuItem>
                <MenuItem value={50} sx={{ fontSize: "12px" }}>
                  {" "}
                  50 Rows
                </MenuItem>
              </Select>
            </Grid>
          </Grid>
        }
      </Grid>
    </MainCard>
  );
}

export default connect(null, { getSubscriptionHistory })(TableCollapsible);
