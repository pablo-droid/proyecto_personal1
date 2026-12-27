import { NavLink, Outlet } from 'react-router';

export const AdminPage = () => {
    return (
        <>
            <div>
                <NavLink to='users'>Users</NavLink>
            </div>
            
            <Outlet />
        </>
    );
}