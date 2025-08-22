import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"

const PrivateRoutes = ({ children }) => {
    const { isAuthenticated } = useAuth();

    return isAuthenticated ? children : <Navigate to="/" />;
};

export default PrivateRoutes;
