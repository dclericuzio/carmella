// /lib/authService.js
import { 
  signInAdmin, 
  signOutAdmin, 
  onAdminAuthStateChanged,
  auth 
} from './firebaseClient';

// Admin user management
export class AuthService {
  constructor() {
    this.currentUser = null;
    this.listeners = [];
  }

  // Sign in with email and password
  async signIn(email, password) {
    const result = await signInAdmin(email, password);
    if (result.success) {
      this.currentUser = result.user;
      
      // Store auth token in cookie for middleware
      if (typeof window !== 'undefined') {
        const token = await result.user.getIdToken();
        document.cookie = `firebase-auth-token=${token}; path=/; max-age=3600; secure; samesite=strict`;
      }
      
      this.notifyListeners();
    }
    return result;
  }

  // Sign out
  async signOut() {
    const result = await signOutAdmin();
    if (result.success) {
      this.currentUser = null;
      
      // Clear auth token cookie
      if (typeof window !== 'undefined') {
        document.cookie = 'firebase-auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      }
      
      this.notifyListeners();
    }
    return result;
  }

  // Get current user
  getCurrentUser() {
    return this.currentUser;
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!this.currentUser;
  }

  // Listen to auth state changes
  onAuthStateChanged(callback) {
    this.listeners.push(callback);
    
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback);
    };
  }

  // Notify all listeners
  notifyListeners() {
    this.listeners.forEach(callback => callback(this.currentUser));
  }

  // Initialize auth state listener
  init() {
    onAdminAuthStateChanged(async (user) => {
      this.currentUser = user;
      
      if (user) {
        // Update token cookie when user is authenticated
        if (typeof window !== 'undefined') {
          try {
            const token = await user.getIdToken();
            document.cookie = `firebase-auth-token=${token}; path=/; max-age=3600; secure; samesite=strict`;
          } catch (error) {
            console.error('Error getting token:', error);
          }
        }
      } else {
        // Clear token cookie when user is not authenticated
        if (typeof window !== 'undefined') {
          document.cookie = 'firebase-auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        }
      }
      
      this.notifyListeners();
    });
  }
}

// Create singleton instance
export const authService = new AuthService();

// Initialize on import
if (typeof window !== 'undefined') {
  authService.init();
}
