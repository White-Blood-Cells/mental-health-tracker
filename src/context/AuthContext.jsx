import React, { createContext, useState, useEffect, useContext } from 'react';
import { storage } from '../services/storage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = storage.getUser();
        if (storedUser) {
            setUser(storedUser);
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Mock login
        const mockUser = { id: 1, name: 'User', email };
        storage.setUser(mockUser);
        setUser(mockUser);
        return true;
    };

    const signup = (name, email, password) => {
        // Mock signup
        const mockUser = { id: 1, name, email };
        storage.setUser(mockUser);
        setUser(mockUser);
        return true;
    };

    const logout = () => {
        storage.removeUser();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
