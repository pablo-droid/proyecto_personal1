import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth";

export const PrivateRoutes = ({requiredRoles}) => {
    const {user, isLogged, isLoading} = useAuth();

    return (
        <>
            {isLoading ? (
                <p>Now loading...</p>
            ) : !isLogged ? (
                <Navigate replace to='/login' />
            ) : !requiredRoles.includes(user.role) ? (
                <Navigate replace to='/' />
            ) : (
                <Outlet />
            )}
        </>
    );
}