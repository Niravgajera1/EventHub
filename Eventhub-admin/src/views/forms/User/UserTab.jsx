import PropTypes from 'prop-types';
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';


import { connect, useSelector, } from "react-redux";
import { useTheme } from '@mui/material/styles';
import KeyboardArrowLeftOutlinedIcon from '@mui/icons-material/KeyboardArrowLeftOutlined';
import { Box, Grid, Tab, Tabs, Typography, Button } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import { gridSpacing } from 'store/constant';
import { loadUser } from "store/slices/userLoginAction";
import AccountCircleTwoToneIcon from '@mui/icons-material/AccountCircleTwoTone';
import { useNavigate } from 'react-router-dom';
import ContactPageIcon from '@mui/icons-material/ContactPage';

import UserDetailsTab from './UserDetailsTab';
import SubscriptionHistory from './SubscriptionHistory';
import { padding } from '@mui/system';

// tab content
function TabPanel({ children, value, index, ...other }) {
    return (
        <div role="tabpanel" hidden={value !== index} id={`simple-tabpanel-${index}`} aria-labelledby={`simple-tab-${index}`} {...other}>
            {value === index && (
                <Box sx={{ p: 0 }}>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    );
}

TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.any.isRequired,
    value: PropTypes.any.isRequired
};

function a11yProps(index) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`
    };
}

// ================================|| UI TABS - SAMPLE ||================================ //

function UserTabs({ loadUser }) {
    const theme = useTheme();
    const navigate = useNavigate();
    const [value, setValue] = React.useState(0);
    const handleChange = (event, newValue) => {
        setValue(newValue);
    };
    const handleNavigate = () => {
        loadUser()
        navigate(-1);
    }
    const { userDetails } = useSelector((state) => state.user);
    return (
        <MainCard id="userDetailsId"  >
            <Grid container spacing={gridSpacing}>
                <Grid item xs={12}>
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                        <Tabs
                            value={value}
                            variant="scrollable"
                            onChange={handleChange}
                            sx={{
                                mb: 1,

                                '& a': {
                                    minHeight: 'auto',
                                    minWidth: 10,
                                    py: 1.5,
                                    px: 0,
                                    mr: 2.2,
                                    fontSize: "13px",
                                    color: theme.palette.grey[600],
                                    display: 'flex',
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                },
                                '& a.Mui-selected': {
                                    color: '#FF5A17'
                                },
                                "& .MuiTabs-indicator": {
                                    backgroundColor: "#FF5A17"
                                },
                                '& a > svg': {
                                    mb: '0px !important',
                                    mr: 1.1
                                },
                                "& a:hover": {
                                    color: '#FF5A17'
                                }
                            }}
                        >
                            <Tab
                                component={Link}
                                to="#"
                                icon={<AccountCircleTwoToneIcon sx={{ fontSize: '1.3rem' }} />}
                                label={" User Details"}
                                {...a11yProps(0)}
                            />
                            {
                              userDetails&&  userDetails?.type === 2 &&
                                <Tab
                                    component={Link}
                                    to="#"
                                    icon={<ContactPageIcon sx={{ fontSize: '1.3rem' }} />}
                                    label={
                                        'Subscription History'
                                    }
                                    {...a11yProps(1)}
                                />
                            }
                        </Tabs>
                        <Box sx={{ display: "flex", justifyContent: "flex-end", mr: 1, alignItems: "center" }}>
                            <Button onClick={handleNavigate} startIcon={<KeyboardArrowLeftOutlinedIcon />} variant="outlined" sx={{
                                float: "right",
                                borderRadius: "10px",
                                ml: 1,
                                fontSize: "13px",

                                borderColor: 'gray',
                                color: 'gray',
                                '&:hover': {
                                    borderColor: 'darkgray',
                                },
                            }}>Back </Button>


                        </Box>
                    </Box>
                    <TabPanel value={value} index={0} className="inboxid">
                        <UserDetailsTab />
                    </TabPanel>
                    <TabPanel  value={value} index={1} className="inboxid">


                        <SubscriptionHistory />

                    </TabPanel>


                </Grid>
            </Grid>
        </MainCard>
    );
}

export default connect(null, { loadUser })(UserTabs)