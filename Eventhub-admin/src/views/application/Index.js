import { useState } from "react";

// material-ui
import { useTheme } from "@mui/material/styles";
import { CardContent, Grid, Tab, Tabs, Typography } from "@mui/material";
import { useMediaQuery } from "@mui/material";
import DevicesOtherIcon from '@mui/icons-material/DevicesOther';

// project imports
import { gridSpacing } from "store/constant";
import { activeItem } from "store/slices/menu";
import useConfig from "hooks/useConfig";
import MainCard from "ui-component/cards/MainCard";

import UserProfile from "views/application/UpdateProfile";
import ActiveSession from "./ActiveSession";
import ChangeAdminPassword from "views/application/ChangePasswordAdmin";
import TwoFactorAuth from "./TwoFactorAuth";
import LogoutModal from "views/application/LogoutModal";

// assets
import { IconLogout, IconKey, IconUser, IconShieldLock } from "@tabler/icons";

// third-party
import { useDispatch } from "react-redux";

// tabs
function TabPanel({ children, value, index, ...other }) {
  return (
    <div role="tabpanel" hidden={value !== index} id={`tabpanel-${index}`} aria-labelledby={`tab-${index}`} {...other}>
      {value === index && <div>{children}</div>}
    </div>
  );
}
function a11yProps(index) {
  return {
    id: `tab-${index}`,
    "aria-controls": `tabpanel-${index}`,
  };
}

// tabs option
const tabsOption = [
  {
    label: "User Profile",
    icon: <IconUser />,
    caption: "Profile Details",
  },
  {
    label: "Change Password",
    icon: <IconKey />,
    caption: "Update profile security",
  },
  {
    label: "Two-factor authentication",
    icon: <IconShieldLock />,
    caption: "Increase your account's security",
  },
  {
    label: "Logout",
    icon: <IconLogout />,
    caption: "",
  },
];

const Index = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const { borderRadius } = useConfig();

  const [value, setValue] = useState(0);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const dispatch = useDispatch();
  dispatch(activeItem([""]));

  const handleChange = (event, newValue) => {
    if (newValue === 3) {
      setShowLogoutModal(true);
    } else {
      setValue(newValue);
    }
  };

  return (
    <>
      <Grid container spacing={gridSpacing}>
        <Grid item xs={12}>
          <MainCard
            title={
              <Typography sx={{ fontSize: "14px", fontWeight: 600 }} variant="h5">
                Account Settings
              </Typography>
            }
            content={false}
          >
            <Grid container spacing={gridSpacing}>
              <Grid item xs={12} lg={4}>
                <CardContent >
                  <Tabs
                    value={value}
                    onChange={handleChange}
                    orientation={isSmallScreen ? "horizontal" : "vertical"}
                    variant="scrollable"
                    sx={{
                      "& .MuiTabs-flexContainer": {
                        borderBottom: "none",
                      },
                      "& button": {
                        color: theme.palette.grey[600],
                        minHeight: "auto",
                        minWidth: isSmallScreen ? "33%" : "100%",
                        py: 1.5,
                        px: 2,
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "flex-start",
                        textAlign: "left",
                        justifyContent: "flex-start",
                        borderRadius: `${borderRadius}px`,
                      },
                      "& button.Mui-selected": {
                        color: theme.palette.secondary.main,
                        background: theme.palette.secondary.light,
                      },
                      "& button > svg": {
                        marginBottom: "0px !important",
                        marginRight: 1.25,
                        marginTop: 1.25,
                        height: 20,
                        width: 20,
                      },
                      "& button > div > span": {
                        display: "block",
                      },
                      "& > div > span": {
                        display: "none",
                      },
                    }}
                  >
                    {tabsOption.map((tab, index) => (
                      <Tab
                        key={index}
                        icon={tab.icon}
                        label={
                          <Grid container direction="column">
                            <Typography variant="subtitle1" color="inherit" sx={{ mt: tab.caption ? "" : "4px" }}>
                              {tab.label}
                            </Typography>
                            <Typography component="div" variant="caption" sx={{ textTransform: "capitalize" }}>
                              {tab.caption}
                            </Typography>
                          </Grid>
                        }
                        sx={{ "& .MuiTab-iconWrapper": { mt: tab.caption ? "" : "6px" } }}
                        {...a11yProps(index)}
                      />
                    ))}
                  </Tabs>
                </CardContent>
              </Grid>

              <Grid item xs={12} lg={8}>
                <CardContent sx={{ borderLeft: "1px solid", borderColor: theme.palette.grey[200], height: "100%", }}>

                  <TabPanel value={value} index={0}>
                    <UserProfile />
                  </TabPanel>

                  {/* <TabPanel value={value} index={1}>
                    <ActiveSession />
                  </TabPanel> */}

                  <TabPanel value={value} index={1}>
                    <ChangeAdminPassword />
                  </TabPanel>

                  <TabPanel value={value} index={2}>
                    <TwoFactorAuth />
                  </TabPanel>

                </CardContent>
              </Grid>
            </Grid>
          </MainCard>
        </Grid>
      </Grid>

      {showLogoutModal && (
        <LogoutModal
          open={showLogoutModal}
          close={() => setShowLogoutModal(false)}
        />
      )}
    </>
  );
};

export default Index;
