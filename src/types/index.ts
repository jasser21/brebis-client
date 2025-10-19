// User interface matching Node.js backend
export interface User {
    _id?: string;
    id: string;
    nom: string;
    email: string;
    role: 'user' | 'admin';
    nombreBrebis: number;
    montantTotalInvesti: number;
    investissements?: string[];
    isActive?: boolean;
    createdAt?: string;
    updatedAt?: string;
}

// Brebis (Sheep) interface matching Node.js backend
export interface Brebis {
    _id?: string;
    id: string;
    nom: string;
    description: string;
    prix: number;
    image: string;
    age?: number;
    race?: string;
    disponible: boolean;
    vendue: boolean;
    achetePar?: string | User;
    dateAchat?: string;
    caracteristiques?: {
        poids?: number;
        sante?: 'Excellente' | 'Bonne' | 'Moyenne';
        reproduction?: boolean;
    };
    createdAt?: string;
    updatedAt?: string;
}

// Investment interface matching Node.js backend
export interface Investment {
    _id?: string;
    id: string;
    user: string | User;
    brebis: string | Brebis;
    montant: number;
    statut: 'en_attente' | 'confirme' | 'annule';
    transaction?: string | Transaction;
    dateInvestissement: string;
    gains: number;
    actif: boolean;
    createdAt?: string;
    updatedAt?: string;
}

// Transaction interface matching Node.js backend
export interface Transaction {
    _id?: string;
    id: string;
    user: string | User;
    montant: number;
    type: 'achat' | 'retrait' | 'gain';
    statut: 'en_attente' | 'complete' | 'echoue';
    stripeSessionId?: string;
    stripePaymentIntentId?: string;
    description?: string;
    createdAt?: string;
    updatedAt?: string;
}

// Auth response from Node.js API
export interface AuthResponse {
    success: true;
    message: string;
    data: {
        user: User;
        token: string;
    };
}

// API Success response wrapper
export interface ApiResponse<T = any> {
    success: boolean;
    message?: string;
    data?: T;
    count?: number;
    total?: number;
    totalPages?: number;
    currentPage?: number;
}

// API Error response
export interface ApiError {
    success: false;
    message: string;
    errors?: Record<string, string[]>;
}

// Dashboard stats
export interface DashboardStats {
    nombreBrebis: number;
    montantTotalInvesti: number;
    totalInvestissements: number;
    montantTotal: number;
    gainsTotal: number;
    investissementsActifs: number;
}

// Admin dashboard stats
export interface AdminDashboardStats {
    totalUsers: number;
    totalBrebis: number;
    totalInvestissements: number;
    revenusTotal: number;
    brebisDisponibles: number;
    brebisVendues: number;
    utilisateursActifs: number;
}

// Activity
export interface Activity {
    _id?: string;
    id: string;
    brebis: Brebis;
    montant: number;
    dateInvestissement: string;
    statut: string;
}