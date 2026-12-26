import { NavLink, Outlet } from 'react-router';

export const AdminPage = () => {
    return (
        <>
            <h1>ADMIN</h1>

            <div>
                <NavLink to='users'>Users</NavLink>
            </div>
            
            <Outlet />
        </>
    );
}