
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import FilterAltOffOutlinedIcon from '@mui/icons-material/FilterAltOffOutlined';
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import ContactMailOutlinedIcon from '@mui/icons-material/ContactMailOutlined';
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import TranslateIcon from '@mui/icons-material/Translate';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import ContentPasteIcon from '@mui/icons-material/ContentPaste';
import GridViewIcon from '@mui/icons-material/GridView';

import { IconAdjustmentsHorizontal } from '@tabler/icons';

const modules = {
  id: "other",

  type: "group",
  children: [
    {
      id: "dashboard",
      title: "Dashboard",
      type: "item",
      url: "/dashboard",
      icon: <GridViewIcon />,
      breadcrumbs: false,
      size: "large"
    },
    {
      id: "users",
      title: "Users",
      type: "item",
      url: "/users",
      icon: <PeopleOutlineIcon />,
      breadcrumbs: false,
      size: "large"
    },

    {
      id: "categories",
      title: "Categories",
      type: "item",
      url: "/categories",
      icon: <CategoryOutlinedIcon />,
      breadcrumbs: false,
      size: "large"
    },

    {
      id: "Product",
      title: "Products",
      type: "item",
      url: "/products",
      icon: <ShoppingBagOutlinedIcon />,
      breadcrumbs: false,
      size: "large"
    },

    // {
    //   id: "support",
    //   title: "Support Tickets",
    //   type: "item",
    //   url: "/support-tickets",
    //   icon: <ContactMailOutlinedIcon />,
    //   breadcrumbs: false,
    //   size: "large",
    //   chip: {
    //     color: "secondary",
    //     variant: "filled",
    //     size: "small",
    //     avatar: false, 
    //   },
    // },

    {
      id: "notifications",
      title: "Notifications",
      type: "item",
      url: "/notifications",
      icon: <NotificationsNoneIcon />,
      breadcrumbs: false,
      size: "large"
    },

    {
      id: "control",
      title: "Control",
      type: "collapse",
      icon: IconAdjustmentsHorizontal,
      children: [
        {
          id: "languages",
          title: "Languages",
          type: "item",
          url: "/languages",
          icon: <TranslateIcon />,
          breadcrumbs: false,
        },
        {
          id: "labels",
          title: "Labels",
          type: "item",
          url: "/labels",
          icon: <TextFieldsIcon />,
          breadcrumbs: false,
        },
        {
          id: "cms",
          title: "CMS",
          type: "item",
          url: "/cms",
          icon: <ContentPasteIcon />,
          breadcrumbs: false,
          size: "small"
        },
        {
          id: "settings",
          title: "Settings",
          type: "item",
          url: "/settings",
          icon: <SettingsOutlinedIcon />,
          breadcrumbs: false,
          size: "small"
        },
      ]
    },
  ],
};

export default modules;
