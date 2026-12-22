import { useState, useEffect } from 'react';
import { AuthContext } from './AuthContext';
import { useFetch } from '../hooks/useFetch';

export const AuthProvider = ({ children }) => {
    const { isLoading, error, fetchData } = useFetch(true);
    const [user, setUser] = useState(null);

    const isLogged = Boolean(user);
    
    useEffect(() => {
        const checkLogged = async () => {
            try {
                const response = await fetchData('/auth/');
                if (response.ok) {
                    setUser(response.data);
                }
            } catch (error) {
                setUser(null);
            }
        }
        checkLogged();
    }, []);

    const register = async (username, password) => {
        try {
            const response = await fetchData('/auth/new', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });
            if (response.ok) {
                setUser(response.data);
            }
            return response;
        } catch (error) {
            setUser(null);
            return error;
        }
    }

    const login = async (username, password) => {
        try {
            const response = await fetchData('/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });
            if (response.ok) {
                setUser(response.data);
            }
            return response;
        } catch (error) {
            setUser(null);
            return error;
        }
    }

    const logout = async () => {
        try {
            const response = await fetchData('/auth/logout', {
                method: 'POST'
            });
            if (response.ok) {
                setUser(null);
            }
            return response;
        } catch (error) {
            setUser(null);
            return error;
        }
    }

    return (
        <AuthContext.Provider value={{ isLoading, error, user, isLogged, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};