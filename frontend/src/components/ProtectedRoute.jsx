import { Navigate, Outlet } from "react-router-dom"
import {useAuth} from "../context/AuthContext.jsx";

const ProtectedRoutes = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return <h2>loading....</h2>
    }

    return user ? <Outlet /> : <Navigate to='/login' replace />
};

export default ProtectedRoutes;