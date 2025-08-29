import { lazy } from "react";

// project imports
import MainLayout from "layout/MainLayout";
import Loadable from "ui-component/Loadable";
import AuthGuard from "utils/route-guard/AuthGuard";

// Dashboard
const Dashboard = Loadable(lazy(() => import("views/forms/Dashboard/Dashboard")));
// const UnderConstruction = Loadable(lazy(() => import("views/pages/maintenance/UnderConstruction")))
const User = Loadable(lazy(() => import("views/forms/User/Index")))
const UserDetails = Loadable(lazy(() => import("views/forms/User/UserTab")))

const UpdateProfile = Loadable(lazy(() => import("views/application/Index")))

const CMS = Loadable(lazy(() => import("views/forms/CMS/CMS")))
const AddCMS = Loadable(lazy(() => import("views/forms/CMS/AddCMS")))
const EditCMS = Loadable(lazy(() => import("views/forms/CMS/EditCMS")))

const Settings = Loadable(lazy(() => import("views/forms/Settings/Settings")))

const Notifications = Loadable(lazy(() => import("views/forms/Notification/Notification")))
const NotificationDetails = Loadable(lazy(() => import("views/forms/Notification/NotificationDetails")))

const Product = Loadable(lazy(() => import("views/forms/Product-Management/Index")))
const ProductDetails = Loadable(lazy(() => import("views/forms/Product-Management/ProductDetails")))

const Categories = Loadable(lazy(() => import("views/forms/Category-Management/Index")))
const AddCategory = Loadable(lazy(() => import("views/forms/Category-Management/AddCategory")))
const EditCategory = Loadable(lazy(() => import("views/forms/Category-Management/EditCategory")))

const LanguageManagement = Loadable(lazy(() => import("views/forms/Language-Management/index")));

const LabelManagement = Loadable(lazy(() => import("views/forms/Label-Management/index")));
// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: "/",
  element: (
    <AuthGuard>
      <MainLayout />
    </AuthGuard>
  ),
  children: [
    {
      path: "/update-profile",
      element: <UpdateProfile />,
    },

    {
      path: "/dashboard",
      element: <Dashboard />,
    },
    {
      path: "/users",
      element: <User />,
    },
    {
      path: "/user-details/:id",
      element: <UserDetails />
    },

    {
      path: "/cms",
      element: <CMS />
    },
    {
      path: "/add-cms",
      element: <AddCMS />
    },
    {
      path: "/edit-blog/:id",
      element: <EditCMS />
    },

    {
      path: "/settings",
      element: <Settings />
    },
    {
      path: "/notifications",
      element: <Notifications />
    },
    {
      path: "/notification/view/:id",
      element: <NotificationDetails />
    },

    {
      path: "/products",
      element: <Product />
    },
    {
      path: "/categories",
      element: <Categories />,
    },
    {
      path: "/categories/add-category",
      element: <AddCategory />
    },
    {
      path: "/categories/update-category/:id",
      element: <EditCategory />
    },

    {
      path: "/languages",
      element: <LanguageManagement />,
    },

    {
      path: "/labels",
      element: <LabelManagement />,
    },
    {
      path:"/products/details/:id",
      element: <ProductDetails />,
    }
  ],
};

export default MainRoutes;
