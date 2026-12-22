import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../hooks/useAuth';

export const PublicRoutes = () => {
    const {isLoading, isLogged} = useAuth();
    return isLoading ? null : !isLogged ? <Outlet /> : <Navigate replace to='/'/>
};