import React, { useEffect, useState } from 'react'

// Project Imports
import TotalIncomeDarkCard from "./TotalIncomeDarkCard";
import MainCard from 'ui-component/cards/MainCard';
import { userChangeStatus } from 'store/slices/userAction';
import SubCard from 'ui-component/cards/SubCard';
import { StyledTableCell } from 'ui-component/StyledTableCell';
import RevenueCard from './RevenueCard';
import BarChart from './MonthlyBarChart';
import { getDashboardDetails, getDashboardUsers } from "store/slices/dashboardAction";

// Third party imports
import { Link } from "react-router-dom"
import { DateRangePicker } from "rsuite";
import { connect, useSelector } from "react-redux";
import { startOfDay, endOfDay, subDays, format, isAfter } from "date-fns";

// MUI imports
import { Grid, Divider, Typography, Avatar, Table, Button, TableBody, TableContainer, Box, TableHead, TableCell, TableRow, Skeleton, Chip, } from "@mui/material"
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import MuiTooltip from "@mui/material/Tooltip";
import GroupIcon from '@mui/icons-material/Group';
import SupervisedUserCircleIcon from '@mui/icons-material/SupervisedUserCircle';
import VisibilityIcon from "@mui/icons-material/Visibility";
import "rsuite/dist/rsuite.min.css"; // or 'rsuite/dist/rsuite.min.css'
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { UserTableLoader6 } from "ui-component/cards/Skeleton/TableLoader";
import MonetizationOnTwoToneIcon from '@mui/icons-material/MonetizationOnTwoTone';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import { useTheme } from '@mui/styles';

const Dashboard = ({ getDashboardDetails, getDashboardUsers, userChangeStatus }) => {

  const [isLoading, setIsLoading] = React.useState(false)
  const [searchLoading, setSearchLoading] = React.useState(false)
  const [loading, setLoading] = React.useState(false);
  const theme = useTheme();
  const [date, setDate] = React.useState([
    startOfDay(subDays(new Date(), 6)), // 6 days ago, start of the day
    endOfDay(new Date()) // today, end of the day
  ])
  const [defaultDate, setDefaultDate] = React.useState([
    startOfDay(subDays(new Date(), 6)), // 6 days ago, start of the day
    endOfDay(new Date()) // today, end of the day
  ])
  const dashboardDetails = useSelector((state) => state.dashboard.dashboardDetails)
  const DashboardUsers = useSelector((state) => state?.dashboard?.dashboardUsers);
  let start_date;
  let end_date;
  if (!date || !Array.isArray(date) || date.length < 2) {
    start_date = format(new Date(), "yyyy-MM-dd");
    end_date = format(new Date(), "yyyy-MM-dd");
  } else {
    // Ensure that date[0] and date[1] are valid Date objects
    const startDate = new Date(date[0]);
    const endDate = new Date(date[1]);

    // Check if the dates are valid
    start_date = isNaN(startDate.getTime()) ? format(new Date(), "yyyy-MM-dd") : format(startDate, "yyyy-MM-dd");
    end_date = isNaN(endDate.getTime()) ? format(new Date(), "yyyy-MM-dd") : format(endDate, "yyyy-MM-dd");
  }
  useEffect(() => {
    setIsLoading(true)
    // Action for get dashboard details
    getDashboardDetails(start_date, end_date).then((res) => {
      setIsLoading(false)
    }).catch((error) => {
      console.log(error);
    })
  }, [date])

  useEffect(() => {
    setLoading(true)
    // Action for get dashboard pending business users list
    getDashboardUsers().then((resp) => {
      setLoading(false)

    }).catch((error) => {
      console.log(error);
    })
  }, [])


  // ======> Date range for date filter <=====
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

  // ======> Reset for date <=====

  const handleReset = () => {
    if(ischange)
    {
      setDate([
        startOfDay(subDays(new Date(), 6)), // 6 days ago, start of the day
        endOfDay(new Date()) // today, end of the day
      ])
      setIsLoading(true)
      getDashboardDetails(format(new Date(defaultDate[0]), "yyyy-MM-dd"), format(new Date(defaultDate[1]), "yyyy-MM-dd")).then((res) => {
        setIsLoading(false)
  
      })
      setIsChange(false)
    }
  
  }
  const [ischange, setIsChange] = useState(false)
  const CalendarDate = (data) => {
    if (data === null) {

      handleReset();
    }
    setDate(data);
    setIsChange(true)
  };

  return (
    <MainCard
      content={false}
      title={
        <Typography
          sx={{ color: "#212121", fontSize: "14px", fontWeight: 600 }}
          variant="h5"
        >
          Dashboard
        </Typography>

      }

    >
      <Divider sx={{ width: "100%" }} />
      <Grid item xs={12} sx={{ paddingX: 2, paddingY: 1 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={4}>
            <DateRangePicker
              className=" input d-inline custom-date-range-picker"
              placeholder={
                "Filter by date range"
              }
              ranges={Ranges}
              format={"dd/MM/yyyy"}
              character={"-to-"}
              block
              onOk={CalendarDate}
              onChange={CalendarDate}
              // defaultValue={date}
              size="lg"
              style={{ width: "100%", userSelect: "none" }}
              value={date}
              disabledDate={(date) => isAfter(date, new Date())}
              cleanable={false}
              editable={false}
            />
          </Grid>

          <Grid item xs={12} sm={6} lg={3} md={4} sx={{ display: "flex", alignItems: "center" }}>
            <Button
              startIcon={<RestartAltIcon />}
              disabled={searchLoading}
              variant="outlined"
              sx={{
                width: "100px",
                fontSize: '13px',
                textTransform: 'none',
                height: "38px",
                borderRadius: '7px',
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
      </Grid>
      <Divider sx={{ width: "100%" }} />
      <Grid item xs={12} sx={{ p: 2 }}>
        <Grid container spacing={2}>

          <Grid item sm={4} xs={12}>
            <TotalIncomeDarkCard
              isLoading={isLoading}
              totalIncome={
                'Total Users'
              }
              data={dashboardDetails?.total_active_users}
              icon={<GroupIcon fontSize="inherit" />}
              color="#FF5A17"
            />
          </Grid>
          <Grid item sm={4} xs={12}>
            <TotalIncomeDarkCard
              isLoading={isLoading}
              totalIncome={
                "Individual Users"
              }
              data={dashboardDetails?.total_individual_users}
              icon={<AssignmentIndIcon fontSize="inherit" />}
              color="#27AE60"
            />
          </Grid>
          <Grid item sm={4} xs={12}>
            <TotalIncomeDarkCard
              isLoading={isLoading}
              totalIncome={
                'Business Users'
              }
              data={
                dashboardDetails?.total_business_users
              }
              icon={<SupervisedUserCircleIcon fontSize="inherit" />}
              color="#27AE60"
            />
          </Grid>

        </Grid>
      </Grid>
      <Divider sx={{ width: "100%" }} />
      <Grid container spacing={2} sx={{ p: 2 }}>
        <Grid item xs={12} sm={12} md={12} lg={8}>
          {isLoading ? (
            <Skeleton variant="rectangular" width={'100%'} height={280} sx={{ borderRadius: "10px" }} />
          ) :
            dashboardDetails?.revenue_graph_data &&
            <BarChart data={dashboardDetails} />
          }





        </Grid>
        <Grid item sm={12} md={12} lg={4}>
          <Grid container spacing={2} >
            <Grid item xs={12} sm={12} md={6} lg={12}>

              <RevenueCard
                primary="Active Subscriptions"
                secondary={dashboardDetails?.total_active_subscription}
                isLoading={isLoading}
                iconPrimary={PermIdentityIcon}
                color={theme.palette.secondary.main}
                elevation={3}
                sx={{
                  '&:hover': {
                    boxShadow: theme.shadows[5],
                    transform: 'translateY(-5px)',
                    transition: '0.3s ease',
                  }

                }}
              />
            </Grid>
            <Grid item xs={12} sm={12} md={6} lg={12}>
              <RevenueCard
                primary="Revenue Amount"
                secondary={`$ ${dashboardDetails?.total_revenue}`}
                iconPrimary={MonetizationOnTwoToneIcon}
                color={theme.palette.secondary.main}
                isLoading={isLoading}
                elevation={3}
                sx={{
                  '&:hover': {
                    boxShadow: theme.shadows[5],
                    transform: 'translateY(-5px)',
                    transition: '0.3s ease',
                  },
                }}
              />

            </Grid>
          </Grid>
        </Grid>
      </Grid>

      <SubCard
        title={<Typography sx={{ fontSize: "14px", fontWeight: 500 }}>Pending Business User Verification</Typography>}
        sx={{
          m: 2,
          ".MuiCardHeader-root": {
            paddingTop: "15px",
            paddingBottom: "15px",
            paddingLeft: "16px"


          },
          ".MuiCardContent-root": {
            paddingX: "0px",
            paddingY: "0px"
          }
        }}
      >
        <TableContainer>
          <Table sx={{ minWidth: 750, overflowX: "auto" }}>
            {/* Table Head */}
            <TableHead>
              <TableRow>
                <StyledTableCell sx={{ width: "25%" }}>User Profile</StyledTableCell>
                <StyledTableCell sx={{ width: "19%" }}>Phone Number</StyledTableCell>
                <StyledTableCell sx={{ width: "19%" }}>Country</StyledTableCell>
                <StyledTableCell sx={{ width: "16%" }}>Signup Request</StyledTableCell>
                <StyledTableCell align="right" sx={{ width: "5%" }}>Actions</StyledTableCell>
              </TableRow>
            </TableHead>

            {/* Table Body */}
            <TableBody>
              {!loading && (Array.isArray(DashboardUsers)) && DashboardUsers?.map((user,index) => (
                <TableRow key={index} hover >


                  {/* Profile Picture */}
                  <TableCell>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item>
                        <Avatar alt={user.name} src={user.profile_pic} />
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
                          {user.name ? user.name : "N/A"}
                        </Typography>

                        <Typography
                          align="left"
                          variant="subtitle2"
                          noWrap
                        >
                          {user.email}
                        </Typography>
                      </Grid>
                    </Grid>

                  </TableCell>
                  {/* Phone Number */}
                  <TableCell>{user.country_code ? user.country_code : ""}  {user.number ? user.number : "N/A"}</TableCell>
                  {/* Country */}
                  <TableCell>{user.country_name ? user.country_name : "N/A"}</TableCell>

                  {/* Email */}
                  <TableCell>
                    {user?.document_status == 0 && (
                      <Chip
                        label="Pending"
                        size="small"
                        sx={{
                          background: theme.palette.primary.light + 60,
                          color: theme.palette.primary.dark,
                        }}
                      />
                    )}
                  </TableCell>

                  {/* Actions */}
                  <TableCell align="end">
                    <Box sx={{ display: "flex", justifyContent: "flex-end" }}>

                      <MuiTooltip
                        title={
                          'View User'
                        }
                      >
                        <Link to={`/user-details/${user._id}`}>
                          <Button
                            variant="contained"
                            size="small"
                            sx={{
                              mr: 1,
                              minWidth: "15px",
                              p: "6px 6px",
                              borderRadius: "8px",
                              background:
                                '#FF5A17',
                              "&:hover": {
                                background:
                                  '#FF5A17',
                              },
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
              {loading && <UserTableLoader6 rows={10} />}
              {!loading && DashboardUsers?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    <Typography
                      variant="h5"
                      component="h6"
                      sx={{ fontSize: "1rem" }}
                    >
                      No Users found
                    </Typography>

                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </SubCard>
    </MainCard>
  )
}

export default connect(null, { getDashboardDetails, getDashboardUsers, userChangeStatus })(Dashboard) 