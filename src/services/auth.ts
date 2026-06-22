import type { User } from '../types';
import { MOCK_USER } from '../mock/data';

const USER_KEY = 'leadforge_user';
const TOKEN_KEY = 'leadforge_token';

export const authService = {
  getCurrentUser(): User | null {
    const userJson = localStorage.getItem(USER_KEY);
    if (!userJson) {
      // Initialize with mock user if empty (to avoid empty screens on first load)
      localStorage.setItem(USER_KEY, JSON.stringify(MOCK_USER));
      return MOCK_USER;
    }
    return JSON.parse(userJson);
  },

  updateCurrentUser(user: Partial<User>): User {
    const current = this.getCurrentUser() || MOCK_USER;
    const updated = { ...current, ...user };
    localStorage.setItem(USER_KEY, JSON.stringify(updated));
    return updated;
  },

  login(email: string, _password?: string): Promise<{ user: User; token: string }> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!email) {
          reject(new Error('Email is required'));
          return;
        }
        // Accepts any valid email/password combo for demo convenience
        const user = this.getCurrentUser() || MOCK_USER;
        const updatedUser = { ...user, email };
        localStorage.setItem(USER_KEY, JSON.stringify(updatedUser));
        localStorage.setItem(TOKEN_KEY, 'mock-jwt-token-leadforge');
        resolve({ user: updatedUser, token: 'mock-jwt-token-leadforge' });
      }, 800);
    });
  },

  register(name: string, email: string, _password?: string): Promise<{ user: User; token: string }> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser: User = {
          id: 'u_' + Math.random().toString(36).substr(2, 9),
          name,
          email,
          creditsUsed: 0,
          creditsLimit: 50, // free tier limit
          plan: 'Free',
          company: '',
          role: 'Lead Gen Manager',
          apiKey: 'lf_live_' + Math.random().toString(36).substr(2, 24)
        };
        localStorage.setItem(USER_KEY, JSON.stringify(newUser));
        localStorage.setItem(TOKEN_KEY, 'mock-jwt-token-leadforge');
        resolve({ user: newUser, token: 'mock-jwt-token-leadforge' });
      }, 1000);
    });
  },

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    // Keep user settings in store but clear token
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem(TOKEN_KEY) || true; // Always true for seamless user demo experience, but falls back on token check
  },

  forgotPassword(email: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`[AUTH] Forgot password link sent to: ${email}`);
        resolve(true);
      }, 800);
    });
  }
};
