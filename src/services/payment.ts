import api from './api';
import { Transaction, ApiResponse } from '../types';

// Payment service interfaces
export interface PaymentIntentResponse {
    clientSecret: string;
    paymentIntentId: string;
}

export interface PaymentConfirmation {
    success: boolean;
    paymentIntentId: string;
    investmentId: string;
    message: string;
}

// ============================================
// PAYMENT INTENT ROUTES (Phase 2)
// ============================================

// Create payment intent for investment
export const createPaymentIntent = async (investmentId: string): Promise<PaymentIntentResponse> => {
    const response = await api.post<ApiResponse<PaymentIntentResponse>>('/payments/create-payment-intent', {
        investmentId
    });
    return response.data.data!;
};

// Confirm payment success
export const confirmPayment = async (paymentIntentId: string, investmentId: string): Promise<PaymentConfirmation> => {
    const response = await api.post<ApiResponse<PaymentConfirmation>>('/payments/confirm', {
        paymentIntentId,
        investmentId
    });
    return response.data.data!;
};

// ============================================
// LEGACY CHECKOUT ROUTES (Phase 1 - Deprecated)
// ============================================

// Create Stripe checkout session for brebis purchase
export const createCheckoutSession = async (brebisId: string): Promise<{ sessionId: string; url: string }> => {
    const response = await api.post<{ sessionId: string; url: string }>('/payment/create-checkout-session', {
        brebisId
    });
    return response.data;
};

// Get checkout session status
export const getSessionStatus = async (sessionId: string): Promise<any> => {
    const response = await api.get(`/payment/session/${sessionId}`);
    return response.data;
};

// Get user transactions
export const getUserTransactions = async (): Promise<Transaction[]> => {
    const response = await api.get<{ transactions: Transaction[] }>('/payment/transactions');
    return response.data.transactions;
};

// Cancel payment (if possible)
export const cancelPayment = async (paymentIntentId: string): Promise<void> => {
    await api.post('/payments/cancel', {
        paymentIntentId
    });
};

const paymentService = {
    // Phase 2 Methods
    createPaymentIntent,
    confirmPayment,
    cancelPayment,
    // Legacy Methods
    createCheckoutSession,
    getSessionStatus,
    getUserTransactions,
};

export default paymentService;
