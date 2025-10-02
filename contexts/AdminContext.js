'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '@/lib/authService';

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Listen to Firebase auth state changes
    const unsubscribe = authService.onAuthStateChanged((user) => {
      if (user) {
        setIsAuthenticated(true);
        setUser(user.email || user.displayName || 'Admin');
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    });

    // Cleanup listener on unmount
    return unsubscribe;
  }, []);

  const logout = async () => {
    try {
      await authService.signOut();
      // Redirect to login
      if (typeof window !== 'undefined') {
        window.location.href = '/admin/login';
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <AdminContext.Provider value={{ 
      isOpen, 
      setIsOpen, 
      isAuthenticated, 
      user, 
      logout 
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}
