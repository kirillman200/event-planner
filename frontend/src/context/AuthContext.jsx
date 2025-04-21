import { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(() => localStorage.getItem('token'));
    const [refreshToken, setRefreshToken] = useState(() =>
        localStorage.getItem('refresh')
    );
    const navigate = useNavigate();

    const login = (access, refresh) => {
        localStorage.setItem('token', access);
        localStorage.setItem('refresh', refresh);
        setToken(access);
        setRefreshToken(refresh);
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('refresh');
        setToken(null);
        setRefreshToken(null);
        navigate('/');
    };

    const refreshAccessToken = async () => {
        if (!refreshToken) {
            logout();
            return;
        }

        try {
            const res = await fetch('/api/token/refresh/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ refresh: refreshToken }),
            });

            if (res.ok) {
                const data = await res.json();
                localStorage.setItem('token', data.access);
                setToken(data.access);
            } else {
                logout();
            }
        } catch (err) {
            console.error('Token refresh failed:', err);
            logout();
        }
    };

    useEffect(() => {
        refreshAccessToken();
    }, []);

    useEffect(() => {
        const interval = setInterval(refreshAccessToken, 1000 * 60 * 4.5);
        return () => clearInterval(interval);
    }, [refreshToken]);

    return (
        <AuthContext.Provider value={{ token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
