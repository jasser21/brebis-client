import api from './api';
import { Investment, ApiResponse } from '../types';

// Investment API service
const investmentService = {
    // Create a new investment
    createInvestment: async (brebisId: string): Promise<Investment> => {
        const response = await api.post<Investment>('/investments', {
            brebisId
        });
        // L'intercepteur api.ts extrait automatiquement response.data.data
        // Donc response.data contient directement l'investment
        return response.data;
    },

    // Get user's investments
    getUserInvestments: async (userId?: string): Promise<Investment[]> => {
        const url = userId ? `/investments/user/${userId}` : '/investments/user';
        const response = await api.get<ApiResponse<Investment[]>>(url);
        return response.data.data || [];
    },

    // Get all investments (admin only)
    getAllInvestments: async (): Promise<Investment[]> => {
        const response = await api.get<ApiResponse<Investment[]>>('/investments');
        return response.data.data || [];
    },

    // Update investment status
    updateInvestment: async (investmentId: string, updates: Partial<Investment>): Promise<Investment> => {
        const response = await api.put<ApiResponse<Investment>>(`/investments/${investmentId}`, updates);
        return response.data.data!;
    },

    // Get investment by ID
    getInvestmentById: async (investmentId: string): Promise<Investment> => {
        const response = await api.get<ApiResponse<Investment>>(`/investments/${investmentId}`);
        return response.data.data!;
    },

    // Cancel investment (if allowed)
    cancelInvestment: async (investmentId: string): Promise<Investment> => {
        const response = await api.put<ApiResponse<Investment>>(`/investments/${investmentId}`, {
            statut: 'annule'
        });
        return response.data.data!;
    }
};

export default investmentService;