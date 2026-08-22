import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../services/api';
import { demoUsers } from '../data/ksrCampusData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('ksr_token') || '');
  
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('ksr_findit_current_user');
    const storedToken = localStorage.getItem('ksr_token');
    if (saved && storedToken) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    // If no token exists, default to unauthenticated null state
    return null;
  });

  const [loading, setLoading] = useState(false);
  const [availableUsers, setAvailableUsers] = useState(demoUsers);

  // Sync token and user profile on mount
  useEffect(() => {
    const fetchMe = async () => {
      const storedToken = localStorage.getItem('ksr_token');
      if (storedToken) {
        try {
          const res = await authApi.getMe();
          if (res?.data?.user) {
            setCurrentUser(res.data.user);
            localStorage.setItem('ksr_findit_current_user', JSON.stringify(res.data.user));
          }
        } catch (err) {
          console.warn('Token expired or server unreachable.');
          if (err?.status === 401) {
            logout();
          }
        }
      }
    };
    fetchMe();
  }, []);

  // Quick switch role for demo testing using real backend JWT token
  const switchUser = async (userId) => {
    try {
      setLoading(true);
      const res = await authApi.switchPersona(userId);
      if (res?.data?.token && res?.data?.user) {
        setToken(res.data.token);
        setCurrentUser(res.data.user);
        localStorage.setItem('ksr_token', res.data.token);
        localStorage.setItem('ksr_findit_current_user', JSON.stringify(res.data.user));
        return res.data.user;
      }
    } catch (err) {
      console.error('Error switching persona:', err);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      const res = await authApi.login(email, password);
      if (res?.data?.token && res?.data?.user) {
        setToken(res.data.token);
        setCurrentUser(res.data.user);
        localStorage.setItem('ksr_token', res.data.token);
        localStorage.setItem('ksr_findit_current_user', JSON.stringify(res.data.user));
        return { success: true, user: res.data.user };
      }
      throw new Error(res?.message || 'Login failed');
    } catch (err) {
      console.error('Login error:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      const res = await authApi.register(userData);
      if (res?.data?.token && res?.data?.user) {
        setToken(res.data.token);
        setCurrentUser(res.data.user);
        localStorage.setItem('ksr_token', res.data.token);
        localStorage.setItem('ksr_findit_current_user', JSON.stringify(res.data.user));
        return { success: true, user: res.data.user };
      }
      throw new Error(res?.message || 'Registration failed');
    } catch (err) {
      console.error('Registration error:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('ksr_token');
    localStorage.removeItem('ksr_findit_current_user');
    setToken('');
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        token,
        loading,
        isAuthenticated: Boolean(currentUser && token),
        switchUser,
        login,
        register,
        logout,
        availableUsers,
        isAdmin: currentUser?.role === 'ADMIN',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
