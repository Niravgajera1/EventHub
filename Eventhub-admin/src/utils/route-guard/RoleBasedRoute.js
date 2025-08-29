// RoleBasedRoute.js
import PropTypes from "prop-types";
import { Navigate } from "react-router-dom";

// project imports
import useAuth from "hooks/useAuth";

const RoleBasedRoute = ({ children, requiredAccess }) => {
    const { isAuthenticated, admin, loading } = useAuth();

    if (loading) {
        return <div>Loading...</div>; // or a loading spinner
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Handle case where access_data is missing or undefined
    if ((!admin?.access_data || admin?.access_data === null || admin?.access_data === undefined) && isAuthenticated === true && loading === false) {
        return <Navigate to="/unauthorized" replace />;
    }

    // Check if the user has the required access
    const hasAccess = requiredAccess.every((access) => admin?.access_data[access]);

    if (!hasAccess) {
        return <Navigate to="/unauthorized" replace />;
    }

    return children;
};

RoleBasedRoute.propTypes = {
    children: PropTypes.node,
    requiredAccess: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default RoleBasedRoute;
