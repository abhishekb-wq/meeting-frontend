import { api } from '../api';
import { AuthResponse, GoogleAuthUrlResponse, User } from '@/types/api';

export const authService = {
    // Get Google OAuth URL
    async getGoogleAuthUrl(): Promise<string> {
        const { data } = await api.get<GoogleAuthUrlResponse>('/api/auth/google/url');
        return data.url;
    },

    // Handle Google OAuth callback
    async handleGoogleCallback(code: string): Promise<AuthResponse> {
        const { data } = await api.post<AuthResponse>('/api/auth/google/callback', { code });

        // Store token and user
        if (typeof window !== 'undefined') {
            localStorage.setItem('auth_token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
        }

        return data;
    },

    // Get current user
    async getCurrentUser(): Promise<User | null> {
        try {
            const { data } = await api.get<User>('/api/auth/me');
            return data;
        } catch (error) {
            return null;
        }
    },

    // Logout
    async logout(): Promise<void> {
        try {
            await api.post('/api/auth/logout');
        } finally {
            if (typeof window !== 'undefined') {
                localStorage.removeItem('auth_token');
                localStorage.removeItem('user');
            }
        }
    },

    // Check if user is authenticated
    isAuthenticated(): boolean {
        if (typeof window === 'undefined') return false;
        return !!localStorage.getItem('auth_token');
    },

    // Get stored user
    getStoredUser(): User | null {
        if (typeof window === 'undefined') return null;
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    }
};
