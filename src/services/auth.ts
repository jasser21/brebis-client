import api from './api';
import { AuthResponse, User } from '../types';

export const register = async (nom: string, email: string, password: string): Promise<User> => {
    // Node.js registration endpoint
    const response = await api.post<{ user: User; token: string }>('/auth/register', { 
        nom, 
        email, 
        password
    });
    
    // Store token and user data
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));
    
    return response.data.user;
};

export const login = async (email: string, password: string): Promise<User> => {
    // Node.js login endpoint
    const response = await api.post<{ user: User; token: string }>('/auth/login', { email, password });
    
    // Store token and user data
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));
    
    return response.data.user;
};

export const getProfile = async (): Promise<User> => {
    const response = await api.get<{ user: User }>('/auth/me');
    return response.data.user;
};

export const logout = async () => {
    try {
        await api.post('/logout');
    } catch (error) {
        console.error('Logout error:', error);
    } finally {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
    }
};

export const isAuthenticated = (): boolean => {
    const token = localStorage.getItem('token');
    return !!token;
};

export const isAdmin = (): boolean => {
    const user = localStorage.getItem('user');
    if (!user) return false;
    try {
        const parsedUser: User = JSON.parse(user);
        return parsedUser.role === 'admin';
    } catch {
        return false;
    }
};

export const getCurrentUser = (): User | null => {
    const user = localStorage.getItem('user');
    if (!user) return null;
    try {
        return JSON.parse(user) as User;
    } catch {
        return null;
    }
};

const authService = {
    register,
    login,
    getProfile,
    logout,
    isAuthenticated,
    isAdmin,
    getCurrentUser,
};

export default authService;
