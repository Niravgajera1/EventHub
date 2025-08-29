import React, { useEffect } from 'react';

// MUI imports
import {
  Table, TableBody,
  TableCell, TableContainer, Grid, TableHead, Skeleton, TableRow, Avatar, Typography, Divider, Box, Button, Chip
} from '@mui/material';
import KeyboardArrowLeftOutlinedIcon from '@mui/icons-material/KeyboardArrowLeftOutlined';

// third-party imports
import { useTheme } from "@mui/material/styles";
import moment from "moment"
import { Link } from 'react-router-dom';
import { connect, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

// projext-import
import MainCard from 'ui-component/cards/MainCard';
import { UserTableLoader5 } from "ui-component/cards/Skeleton/TableLoader";
import { getNotificationDetails } from "store/slices/notificationAction"
const NotificationDetails = ({ getNotificationDetails }) => {
  
  const { notificationDetails } = useSelector((state) => state.notification);
  const [loading, setLoading] = React.useState(false);
  const theme = useTheme();
  const { id } = useParams()

  useEffect(() => {
    setLoading(true)
    getNotificationDetails(id).then(() => { setLoading(false) })
  }, [])


  return (
    <MainCard
      content={false}
      title={
        <Typography
          sx={{ color: "#212121", fontSize: "14px", fontWeight: 600 }}
          variant="h5"
        >
          Notification Users
        </Typography>}
      secondary={
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Link to="/notifications" style={{ paddingTop: "0px", paddingBottom: "0px", paddingRight: "0px", marginRight: 0, textDecoration: "none" }}>
            <Button type="button"
              variant="outlined"
              startIcon={<KeyboardArrowLeftOutlinedIcon />}
              sx={{


                opacity: 1,
                fontSize: "13px",
                height: '35px',
                width: '100px',
                borderRadius: '7px',

                borderColor: 'gray',
                color: 'gray',
                '&:hover': {
                  borderColor: 'darkgray',
                },
                ml: 1

              }}>
              Back
            </Button>
          </Link></Box>}
    >


      <Divider sx={{ width: "100%" }} />
      <Grid item xs={12} sx={{ paddingY: 1, paddingX: 2 }}>
        <Box sx={{ border: "1px solid #eeeeee", borderRadius: "10px", p: 2 }}>
          <Grid item xs={12}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={2.1}> <Typography variant="h6">Notification Title :</Typography></Grid>
              <Grid item xs={12} sm={9.9}><Typography variant="subtitle2" component="span">{loading ? <Skeleton variant="text" width="100%" /> : notificationDetails?.text}</Typography></Grid>
            </Grid>

          </Grid>
          <Grid item xs={12} sx={{ mt: 1 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={2.1}> <Typography variant="h6">Notification Description :</Typography></Grid>
              <Grid item xs={12} sm={9.9}><Typography variant="subtitle2" component="span">{loading ? <Skeleton variant="text" width="100%" /> : notificationDetails?.description}</Typography></Grid>
            </Grid>

          </Grid>
        </Box>
      </Grid>
      <Divider sx={{ width: "100%" }} />
      <TableContainer>
        <Table sx={{ mt: 1.5, minWidth: 750, overflowX: "auto" }}>
          {/* Table Head */}
          <TableHead>
            <TableRow>
              <TableCell sx={{ width: "5%" }}>#</TableCell>
              <TableCell sx={{ width: "26%" }}>User Profile</TableCell>
              {/* <TableCell sx={{ width: "23%" }}>Username</TableCell> */}
              <TableCell sx={{ width: "13%" }}>Status</TableCell>
              <TableCell sx={{ width: "20%" }}>Sent Date</TableCell>
              <TableCell sx={{ width: "13%" }}>Delivery Date</TableCell>

            </TableRow>
          </TableHead>

          {/* Table Body */}
          <TableBody>
            {!loading && notificationDetails?.user_data?.map((user, i) => (
              <TableRow key={user._id} hover >

                <TableCell>{i + 1}</TableCell>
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
                {/* <TableCell>{user.user_name ? user.user_name : "N/A"}</TableCell> */}

                <TableCell>
                  {user.status == "2" && (
                    <Chip
                      label="Sent"
                      size="small"
                      sx={{
                        background:
                          theme.palette.success.light + 60,
                        color: theme.palette.success.dark,
                      }}
                    />
                  )}
                  {user.status == "1" && (
                    <>
                      <Chip
                        label={"Pending"}
                        size="small"
                        sx={{
                          background:
                            '#fff8e1',
                          color: '#ffc107',
                        }}
                      />
                    </>
                  )}
                </TableCell>


                <TableCell>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <Typography variant="h6"
                        component="div">
                        {user.createdAt ? moment(user.createdAt).format("DD/MM/YYYY") : "N/A"}
                      </Typography>

                    </Grid>
                    <Grid item xs={12}>
                      {user.createdAt ? `${moment.utc(user.createdAt).format('HH:mm:ss')} UTC` : "N/A"}
                    </Grid>
                  </Grid>
                </TableCell>
                <TableCell>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <Typography variant="h6"
                        component="div">
                        {user.updatedAt ? moment(user.updatedAt).format("DD/MM/YYYY") : "N/A"}
                      </Typography>
                    </Grid>
                    <Grid item xs={12}>

                      {user.updatedAt ? `${moment.utc(user.updatedAt).format('HH:mm:ss')} UTC` : "N/A"}
                    </Grid>
                  </Grid>
                </TableCell>



              </TableRow>
            ))}
            {loading && <UserTableLoader5 rows={10} />}
            {!loading && notificationDetails?.user_data?.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  <Typography variant="h5" component="h6" sx={{ fontSize: "1rem" }}>
                    No Users found
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </MainCard>
  )
}

export default connect(null, { getNotificationDetails })(NotificationDetails) 