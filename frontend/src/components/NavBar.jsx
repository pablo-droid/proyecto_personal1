import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import { UserLink } from './UserLink';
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
        <header>
            <nav className={'navbar'}>
                <div className='navbar-menu'>
                    <NavLink className='logo' to='/'>256chan</NavLink>
                    <button className='hambaga-menu' type='button' onClick={() => setIsHidden(!isHidden)}>☰</button>
                </div>
                <ul className={`navbar-links ${isHidden ? '' : 'open'}`}>
                    <li>
                        <NavLink to='/'>Home</NavLink>
                    </li>

                    {!isLoading && isLogged ? (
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
                    )}
                </ul>
            </nav>
            {!isLoading && isLogged &&
                <div className='status-bar'>
                    <span>Logged in as: {<UserLink username={user.username}/>}</span>
                    <button type='button' onClick={handleLogout}>Log out</button>
                </div>
            }
        </header>
    );
};