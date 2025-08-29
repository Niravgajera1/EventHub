import { isValidElement, useState } from "react";
import PropTypes from "prop-types";
import { forwardRef, useEffect } from "react";
import { Link } from "react-router-dom";

// material-ui
import { useTheme } from "@mui/material/styles";
import { Chip, ListItemButton, ListItemIcon, ListItemText, Skeleton, Typography, useMediaQuery } from "@mui/material";

// project imports
import { loadUser } from "store/slices/userLoginAction";
import useConfig from "hooks/useConfig";
import { useDispatch, useSelector } from "store";
import { activeItem, openDrawer } from "store/slices/menu";

// third-party
import { connect } from "react-redux";

// ==============================|| SIDEBAR MENU LIST ITEMS ||============================== //

const NavItem = (props) => {

  const { item, level, } = props;
  const dispatch = useDispatch();

  const theme = useTheme();
  const matchesSM = useMediaQuery(theme.breakpoints.down("lg"));
  const [open, setOpen] = useState(false);
  const handleClick = () => {
    setOpen(!open);
  };
  const { borderRadius } = useConfig();
  const { openItem } = useSelector((state) => state.menu);

  const auth = useSelector((state) => state.auth);
  const { loading, ticketCount } = auth;

  let itemTarget = "_self";
  if (item.target) {
    itemTarget = "_blank";
  }

  let listItemProps = {
    component: forwardRef((props, ref) => (
      <Link ref={ref} {...props} to={item.url} target={itemTarget} />
    )),
  };
  if (item?.external) {
    listItemProps = { component: "a", href: item.url, target: itemTarget };
  }

  const itemHandler = (id) => {
    dispatch(activeItem([id]));
    if (matchesSM) dispatch(openDrawer(false));
  };

  useEffect(() => {
    const path = window.location.hash.split("#");

    if (item.url === path[1]) {
      dispatch(activeItem([item.id]));
    }
  }, [dispatch, item.id, item.url]);

  return (
    <>
      <ListItemButton
        {...listItemProps}
        disabled={item.disabled}
        sx={{
          borderRadius: `${borderRadius}px`,
          mb: 0.5,
          alignItems: "center",
          backgroundColor: level > 1 ? "transparent !important" : "inherit",
          py: level > 1 ? 1 : 1.25,
          pl: `${level * 10}px`,
          pr: `${level * 6}px`,
        }}
        selected={openItem?.findIndex((id) => id === item.id) > -1}
        onClick={() => {
          itemHandler(item.id);  // Keeping the item selection logic
          if (item.id !== "users") {
            localStorage.removeItem("userPage")
          }
          if (item.id !== "Product") {
            localStorage.removeItem("productPage")
          }
          if (item.id !== "notifications") {

            localStorage.removeItem("NotificationPage")
          }
          if (item.children) {
            handleClick();  // Toggle the child visibility if there are children
          }
        }}
      >
        <ListItemIcon sx={{ my: "auto", minWidth: !item?.icon ? 18 : 30 }}>
          {item.icon && isValidElement(item.icon) ? item.icon : null}
        </ListItemIcon>
        <ListItemText
          primary={
            <Typography variant={openItem?.findIndex((id) => id === item.id) > -1 ? 'h5' : 'body1'} color="inherit" sx={{ lineHeight: 1.2, fontSize: item.size === 'small' ? "13px" : "14px" }}>
              {item.title}
            </Typography>
          }
          secondary={
            item.caption && (
              <Typography variant="caption" sx={{ ...theme.typography.subMenuCaption }} display="block" gutterBottom>
                {item.caption}
              </Typography>
            )
          }
        />
        {item.chip && (
          loading ? (
            <Skeleton variant="text" width={35} height={25} sx={{ marginLeft: theme.spacing(1), display: "inline-flex", alignItems: "center" }} />
          ) : (
            <Chip
              color={item.chip.color}
              variant={item.chip.variant}
              size={item.chip.size}
              label={ticketCount ? ticketCount : 0}
              sx={{
                "& .MuiChip-label": { overflow: "unset !important" }
              }}
            />
          ))}
      </ListItemButton>
    </>
  );
};

NavItem.propTypes = {
  item: PropTypes.object,
  level: PropTypes.number,
};

export default connect(null, { loadUser })(NavItem);