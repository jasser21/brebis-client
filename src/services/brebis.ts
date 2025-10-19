import api from './api';
import { Brebis, Investment, User, DashboardStats, Activity } from '../types';

// ============================================
// PUBLIC BREBIS ROUTES
// ============================================

// Get all available brebis (public)
export const getAllBrebis = async (disponible?: boolean, page = 1, limit = 10): Promise<{ brebis: Brebis[]; total: number; totalPages: number }> => {
    const params: any = { page, limit };
    if (disponible !== undefined) {
        params.disponible = disponible;
    }
    const response = await api.get<{ brebis: Brebis[]; total: number; totalPages: number }>('/brebis', { params });
    return response.data;
};

// Get a specific brebis by ID (public)
export const getBrebisById = async (id: string): Promise<Brebis> => {
    const response = await api.get<{ brebis: Brebis }>(`/brebis/${id}`);
    return response.data.brebis;
};

// Get brebis statistics
export const getBrebisStats = async (): Promise<any> => {
    const response = await api.get('/brebis/stats');
    return response.data;
};

// ============================================
// USER INVESTMENT ROUTES
// ============================================

// Get user's investments (authenticated)
export const getUserInvestments = async (page = 1, limit = 10, statut?: string): Promise<{ investments: Investment[]; total: number; totalPages: number }> => {
    const params: any = { page, limit };
    if (statut) {
        params.statut = statut;
    }
    const response = await api.get<{ investments: Investment[]; total: number; totalPages: number }>('/investments', { params });
    return response.data;
};

// Get specific investment by ID (authenticated)
export const getInvestmentById = async (id: string): Promise<Investment> => {
    const response = await api.get<{ investment: Investment }>(`/investments/${id}`);
    return response.data.investment;
};

// Get investment statistics (authenticated)
export const getInvestmentStats = async (): Promise<DashboardStats> => {
    const response = await api.get<DashboardStats>('/investments/stats');
    return response.data;
};

// Get recent activities (authenticated)
export const getRecentActivities = async (limit = 5): Promise<Activity[]> => {
    const response = await api.get<{ activities: Activity[] }>('/investments/activities', { params: { limit } });
    return response.data.activities;
};

// ============================================
// ADMIN BREBIS ROUTES
// ============================================

// Admin: Create a new brebis with FormData (for image upload)
export const adminCreateBrebis = async (formData: FormData): Promise<Brebis> => {
    const response = await api.post<{ brebis: Brebis }>('/brebis', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data.brebis;
};

// Admin: Update a brebis with FormData (for image upload)
export const adminUpdateBrebis = async (id: string, formData: FormData): Promise<Brebis> => {
    const response = await api.put<{ brebis: Brebis }>(`/brebis/${id}`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data.brebis;
};

// Admin: Delete a brebis
export const adminDeleteBrebis = async (id: string): Promise<void> => {
    await api.delete(`/brebis/${id}`);
};

// ============================================
// ADMIN USER MANAGEMENT ROUTES
// ============================================

// Admin: Get all users
export const adminGetAllUsers = async (): Promise<User[]> => {
    const response = await api.get<{ users: User[] }>('/admin/users');
    return response.data.users;
};

// Admin: Get user by ID
export const adminGetUserById = async (id: string): Promise<User> => {
    const response = await api.get<{ user: User }>(`/admin/users/${id}`);
    return response.data.user;
};

// Admin: Update user
export const adminUpdateUser = async (id: string, data: Partial<User>): Promise<User> => {
    const response = await api.put<{ user: User }>(`/admin/users/${id}`, data);
    return response.data.user;
};

// Admin: Delete user
export const adminDeleteUser = async (id: string): Promise<void> => {
    await api.delete(`/admin/users/${id}`);
};

// ============================================
// ADMIN DASHBOARD & STATS ROUTES
// ============================================

// Admin: Get dashboard statistics
export const adminGetDashboardStats = async (): Promise<any> => {
    const response = await api.get('/admin/dashboard');
    return response.data;
};

// Admin: Get all investments
export const adminGetAllInvestments = async (): Promise<Investment[]> => {
    const response = await api.get<{ investments: Investment[] }>('/admin/investments');
    return response.data.investments;
};

// Admin: Get all transactions
export const adminGetAllTransactions = async (): Promise<any[]> => {
    const response = await api.get<{ transactions: any[] }>('/admin/transactions');
    return response.data.transactions;
};

const brebisService = {
    getAllBrebis,
    getBrebisById,
    getBrebisStats,
    getUserInvestments,
    getInvestmentById,
    getInvestmentStats,
    getRecentActivities,
    adminCreateBrebis,
    adminUpdateBrebis,
    adminDeleteBrebis,
    adminGetAllUsers,
    adminGetUserById,
    adminUpdateUser,
    adminDeleteUser,
    adminGetDashboardStats,
    adminGetAllInvestments,
    adminGetAllTransactions,
};

export default brebisService;
