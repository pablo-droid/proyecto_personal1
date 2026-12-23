import { NavLink, useNavigate } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import './NavBar.css'

export const NavBar = () => {
    const { user, isLogged, isLoading, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login', { replace: true });
    };

    return (
        <nav>
            <ul>
                <li>
                    <NavLink to='/'>Home</NavLink>
                </li>

                {!isLoading && (
                    isLogged ? (
                        <>
                            {user.role === 'user' && (
                                <li>
                                    <NavLink to='/profile'>Profile</NavLink>
                                </li>
                            )}
                            <li>
                                <button onClick={handleLogout}>Log out</button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li>
                                <NavLink to='/login'>Log in</NavLink>
                            </li>
                            <li>
                                <NavLink to='/register'>Register</NavLink>
                            </li>
                        </>
                    )
                )}
            </ul>
        </nav>
    );
};