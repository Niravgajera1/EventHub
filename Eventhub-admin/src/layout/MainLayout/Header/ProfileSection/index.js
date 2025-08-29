

// material-ui
import { useTheme } from "@mui/material/styles";
import { Avatar, Chip } from "@mui/material";

import { IconSettings } from "@tabler/icons";

import { connect, useSelector } from "react-redux";

// ==============================|| PROFILE MENU ||============================== //

const ProfileSection = (props) => {
  const theme = useTheme();

  const auth = useSelector((state) => state.auth);
  const { admin } = auth;

  return (
    <>
      <Chip
        sx={{
          height: "48px",
          alignItems: "center",
          borderRadius: "27px",
          transition: "all .2s ease-in-out",

          "& svg": {
            stroke: theme.palette.secondary.dark,
          },
          borderColor: theme.palette.secondary.light,
          backgroundColor: theme.palette.secondary.light,
          '&[aria-controls="menu-list-grow"], &:hover': {
            borderColor: theme.palette.secondary.dark,
            background: `${theme.palette.secondary.dark}!important`,
            color: theme.palette.primary.light,
            '& svg': {
              stroke: theme.palette.secondary.light
            }
          },
          "& .MuiChip-label": {
            lineHeight: 0,
          },
        }}
        icon={
          <Avatar
            src={admin?.profile_pic}
            sx={{
              ...theme.typography.mediumAvatar,
              margin: "8px 0 8px 8px !important",
              cursor: "pointer",
            }}

            aria-haspopup="true"
            color="inherit"
          />
        }
        label={
          <IconSettings
            stroke={1.5}
            size="1.5rem"
            color={theme.palette.primary.main}
          />
        }
        variant="outlined"
        aria-haspopup="true"
        color="primary"
      />
    </>
  );
};

export default connect(null, {
  // logout,
})(ProfileSection);
