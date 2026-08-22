import React, { createContext, useContext, useState, useEffect } from 'react';
import { demoUsers } from '../data/ksrCampusData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Default to Vignesh (Lost Item Reporter) as active user
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('ksr_findit_current_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return demoUsers[0];
      }
    }
    return demoUsers[0]; // Vignesh
  });

  const [users, setUsers] = useState(demoUsers);

  useEffect(() => {
    localStorage.setItem('ksr_findit_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  // Quick switch role for seamless demo testing
  const switchUser = (userId) => {
    const target = users.find((u) => u.id === userId) || demoUsers.find((u) => u.id === userId);
    if (target) {
      setCurrentUser(target);
    }
  };

  const login = (email, password) => {
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setCurrentUser(found);
      return { success: true, user: found };
    }
    // Create or fallback
    const newUser = {
      id: `user_${Date.now()}`,
      name: email.split('@')[0],
      email,
      role: 'STUDENT',
      roleTitle: 'Student Member',
      collegeId: 'KSR-2024-STU-999',
      department: 'Campus General',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      itemsReturned: 0,
      trustScore: 'New Member',
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  const register = (userData) => {
    const newUser = {
      id: `user_${Date.now()}`,
      name: userData.name,
      email: userData.email,
      role: 'STUDENT',
      roleTitle: 'Student Member',
      collegeId: userData.collegeId || 'KSR-2024-STU-999',
      department: userData.department || 'Campus Department',
      avatar: userData.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      itemsReturned: 0,
      trustScore: 'New Member',
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    // Reset to default demo user or prompt
    setCurrentUser(demoUsers[0]);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        switchUser,
        login,
        register,
        logout,
        availableUsers: demoUsers,
        isAdmin: currentUser?.role === 'ADMIN',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
