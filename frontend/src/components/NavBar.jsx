import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import './NavBar.css'

export const NavBar = () => {
    const { user, isLogged, isLoading, logout } = useAuth();
    const [isHidden, setIsHidden] = useState(true);

    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login', { replace: true });
    };

    return (
        <nav className={'navbar'}>
            <button className='hambaga-menu' type='button' onClick={() => setIsHidden(!isHidden)}>☰</button>
            <ul className={`navbar-links ${isHidden ? '' : 'open'}`}>
                <li>
                    <NavLink to='/'>Home</NavLink>
                </li>

                {!isLoading && (
                    isLogged ? (
                        <>
                            {user.role === 'user' && (
                                <>
                                    <li>
                                        <NavLink to='/profile'>Profile</NavLink>
                                    </li>
                                    <li>
                                        <NavLink to='/upload'>Upload</NavLink>
                                    </li>
                                    <li>
                                        <NavLink to='/my_uploads'>My Uploads</NavLink>
                                    </li>
                                    <li>
                                        <NavLink to='/favorites'>Favorites</NavLink>
                                    </li>
                                </>
                            )}
                            {user.role === 'admin' && (
                                <li>
                                    <NavLink to='/admin'>Dashboard</NavLink>
                                </li>
                            )}
                            <li>
                                <span>Logged in as: @{user.username} </span>
                                <button type='button' onClick={handleLogout}>Log out</button>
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