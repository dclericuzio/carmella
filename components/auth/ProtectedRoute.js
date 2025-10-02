'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/lib/authService';
import { FaSpinner } from 'react-icons/fa';

export default function ProtectedRoute({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Listen for auth state changes
    const unsubscribe = authService.onAuthStateChanged((user) => {
      console.log('ProtectedRoute: Auth state changed', { user: !!user, pathname: window.location.pathname });
      
      if (user) {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
        // Only redirect if we're not already on the login page
        if (window.location.pathname !== '/login') {
          console.log('ProtectedRoute: Redirecting to login');
          router.push('/login');
        }
      }
      setIsLoading(false);
    });

    return unsubscribe;
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600 text-center flex items-center justify-center">
          <FaSpinner className="animate-spin text-[22px] mr-[10px]" />
          <p className="text-[16px]">Checking authentication</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect to login
  }

  return children;
}
