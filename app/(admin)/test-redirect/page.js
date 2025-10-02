'use client';

import { useEffect, useState } from 'react';
import { authService } from '@/lib/authService';

export default function TestRedirectPage() {
  const [authState, setAuthState] = useState('loading');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = authService.onAuthStateChanged((user) => {
      console.log('TestRedirectPage: Auth state changed', { user: !!user });
      setUser(user);
      setAuthState(user ? 'authenticated' : 'not authenticated');
    });

    return unsubscribe;
  }, []);

  const handleSignOut = async () => {
    try {
      await authService.signOut();
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">Test Redirect Page</h2>
          <p className="mt-2 text-gray-600">This page tests the authentication redirect flow</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Authentication Status</h3>
          <div className="space-y-2">
            <p><strong>State:</strong> {authState}</p>
            <p><strong>User:</strong> {user ? user.email || 'Authenticated' : 'Not authenticated'}</p>
            <p><strong>Path:</strong> {typeof window !== 'undefined' ? window.location.pathname : 'N/A'}</p>
          </div>
        </div>

        <div className="space-y-4">
          <a
            href="/admin"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Go to Admin Dashboard
          </a>
          
          <a
            href="/login"
            className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Go to Login Page
          </a>

          {user && (
            <button
              onClick={handleSignOut}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              Sign Out
            </button>
          )}
        </div>

        <div className="text-center text-sm text-gray-500">
          <p>Check the browser console for debug logs</p>
        </div>
      </div>
    </div>
  );
}
