import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const savedUser = localStorage.getItem('movie_site_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const login = (username, password) => {
        // Default Admin Check
        if (username === 'samri' && password === 'samriunlimited') {
            const adminUser = { username: 'samri', role: 'admin', name: 'Samri Admin' };
            setUser(adminUser);
            localStorage.setItem('movie_site_user', JSON.stringify(adminUser));
            return { success: true, role: 'admin' };
        }

        // Simple mock logic for public users
        if (username && password) {
            const publicUser = { username, role: 'user', name: username };
            setUser(publicUser);
            localStorage.setItem('movie_site_user', JSON.stringify(publicUser));
            return { success: true, role: 'user' };
        }

        return { success: false, message: 'Invalid credentials' };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('movie_site_user');
    };

    const signup = (userData) => {
        const newUser = { ...userData, role: 'user' };
        setUser(newUser);
        localStorage.setItem('movie_site_user', JSON.stringify(newUser));
        return { success: true };
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, signup, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
