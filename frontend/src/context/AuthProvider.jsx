import { useState, useEffect } from 'react';
import { AuthContext } from './AuthContext';
import { apiFetch } from '../api/apiFetch';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setisLoading] = useState(true);

    const isLogged = Boolean(user);
    
    useEffect(() => {
        const checkLogged = async () => {
            try {
                const response = await apiFetch('/auth/self');
                setUser(response.data);
            } catch (error) {
                setUser(null);
            } finally {
                setisLoading(false);
            }
        }
        checkLogged();
    }, []);

    const register = async (username, password) => {
        try {
            const response = await apiFetch('/auth/new', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });

            setUser(response.data);

            return response;
        } catch (error) {
            setUser(null);
            throw error;
        }
    }

    const login = async (username, password) => {
        try {
            const response = await apiFetch('/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });
            
            setUser(response.data);

            return response;
        } catch (error) {
            setUser(null);
            throw error;
        }
    }

    const logout = async () => {
        try {
            const response = await apiFetch('/auth/logout', {
                method: 'POST'
            });
            
            setUser(null);
            
            return response;
        } catch (error) {
            setUser(null);
            throw error;
        }
    }

    return (
        <AuthContext.Provider value={{ user, isLoading, isLogged, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};