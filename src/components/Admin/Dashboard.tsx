import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, isAdmin } from '../../services/auth';
// Using inline SVG icons instead of react-icons for better compatibility

import { 
    getAllBrebis, 
    adminCreateBrebis, 
    adminUpdateBrebis, 
    adminDeleteBrebis,
    adminGetDashboardStats 
} from '../../services/brebis';
import { Brebis } from '../../types';
import Layout from '../Layout/Layout';
import BrebisModal from './Brebis/BrebisModal';
import './Dashboard.css';

const AdminDashboard: React.FC = () => {
    const [brebis, setBrebis] = useState<Brebis[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editingBrebis, setEditingBrebis] = useState<Brebis | null>(null);
    const [stats, setStats] = useState<any>(null);
    const navigate = useNavigate();
    const user = getCurrentUser();

    useEffect(() => {
        if (!isAdmin()) {
            navigate('/dashboard');
            return;
        }
        fetchData();
    }, [navigate]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [brebisData, statsData] = await Promise.all([
                getAllBrebis(),
                adminGetDashboardStats().catch(() => null) // Don't fail if stats endpoint doesn't exist
            ]);
            setBrebis(brebisData.brebis);
            setStats(statsData);
        } catch (err: any) {
            setError('Erreur lors du chargement des données');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateBrebis = async (formData: FormData) => {
        try {
            await adminCreateBrebis(formData);
            await fetchData(); // Refresh data
            setModalOpen(false);
        } catch (err: any) {
            throw new Error(err.response?.data?.message || 'Erreur lors de la création');
        }
    };

    const handleUpdateBrebis = async (formData: FormData) => {
        if (!editingBrebis) return;
        try {
            await adminUpdateBrebis(editingBrebis.id || editingBrebis._id!, formData);
            await fetchData(); // Refresh data
            setModalOpen(false);
            setEditingBrebis(null);
        } catch (err: any) {
            throw new Error(err.response?.data?.message || 'Erreur lors de la modification');
        }
    };

    const handleDeleteBrebis = async (id: string) => {
        if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette brebis ?')) {
            return;
        }
        try {
            await adminDeleteBrebis(id);
            await fetchData(); // Refresh data
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erreur lors de la suppression');
        }
    };

    const openCreateModal = () => {
        setEditingBrebis(null);
        setModalOpen(true);
    };

    const openEditModal = (brebis: Brebis) => {
        setEditingBrebis(brebis);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setEditingBrebis(null);
    };

    const getImageUrl = (brebis: Brebis) => {
        console.log('Admin - Getting image URL for:', brebis.nom);
        console.log('Admin - Image field:', brebis.image);
        
        if (brebis.image) {
            const url = `http://localhost:5000/uploads/${brebis.image}`;
            console.log('Admin - Constructed URL:', url);
            return url;
        }
        console.log('Admin - Using default image');
        return '/default_sheep.png';
    };

    if (loading) {
        return (
            <Layout>
                <div className="loading">
                    <div className="loading-spinner"></div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="admin-dashboard">
                <div className="container">
                    {/* Header */}
                    <div className="dashboard-header">
                        <div>
                            <h1>Dashboard Administrateur</h1>
                            <p>Bienvenue, {user?.nom}!</p>
                        </div>
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    {/* Stats Cards */}
                    {stats && (
                        <div className="stats-cards">
                            <div className="stat-card">
                                <div className="stat-icon">👥</div>
                                <div className="stat-info">
                                    <div className="stat-value">{stats.totalUsers || 0}</div>
                                    <div className="stat-label">Utilisateurs</div>
                                </div>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon">🐑</div>
                                <div className="stat-info">
                                    <div className="stat-value">{stats.totalBrebis || brebis.length}</div>
                                    <div className="stat-label">Total brebis</div>
                                </div>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon">💰</div>
                                <div className="stat-info">
                                    <div className="stat-value">{stats.revenusTotal?.toFixed(2) || '0.00'} €</div>
                                    <div className="stat-label">Revenus total</div>
                                </div>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon">✅</div>
                                <div className="stat-info">
                                    <div className="stat-value">{brebis.filter(b => b.disponible).length}</div>
                                    <div className="stat-label">Disponibles</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Brebis Management */}
                    <div className="dashboard-section">
                        <div className="section-header">
                            <h2>Gestion des Brebis</h2>
                            <button 
                                className="btn btn-primary"
                                onClick={openCreateModal}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                                </svg>
                                Ajouter une brebis
                            </button>
                        </div>

                        <div className="brebis-grid">
                            {brebis.map((sheep) => (
                                <div key={sheep.id || sheep._id} className="brebis-card">
                                    <div className="brebis-image">
                                        <img 
                                            src={getImageUrl(sheep)} 
                                            alt={sheep.nom}
                                            onError={(e) => {
                                                e.currentTarget.src = '/default_sheep.png';
                                            }}
                                        />
                                        <div className={`status-badge ${sheep.disponible ? 'available' : 'sold'}`}>
                                            {sheep.disponible ? 'Disponible' : 'Vendue'}
                                        </div>
                                    </div>
                                    
                                    <div className="brebis-details">
                                        <h3>{sheep.nom}</h3>
                                        <p className="description">{sheep.description}</p>
                                        
                                        <div className="brebis-info">
                                            <div className="info-row">
                                                <span className="label">Prix:</span>
                                                <span className="value">{sheep.prix.toFixed(2)} €</span>
                                            </div>
                                            {sheep.age && (
                                                <div className="info-row">
                                                    <span className="label">Âge:</span>
                                                    <span className="value">{sheep.age} ans</span>
                                                </div>
                                            )}
                                            {sheep.race && (
                                                <div className="info-row">
                                                    <span className="label">Race:</span>
                                                    <span className="value">{sheep.race}</span>
                                                </div>
                                            )}
                                        </div>
                                        
                                        <div className="brebis-actions">
                                            <button 
                                                className="btn btn-secondary btn-sm"
                                                onClick={() => openEditModal(sheep)}
                                            >
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                                                </svg>
                                                Modifier
                                            </button>
                                            <button 
                                                className="btn btn-danger btn-sm"
                                                onClick={() => handleDeleteBrebis(sheep.id || sheep._id!)}
                                            >
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                                                </svg>
                                                Supprimer
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {brebis.length === 0 && (
                            <div className="empty-state">
                                <div className="empty-icon">🐑</div>
                                <h3>Aucune brebis</h3>
                                <p>Commencez par ajouter votre première brebis</p>
                                <button 
                                    className="btn btn-primary"
                                    onClick={openCreateModal}
                                >
                                    Ajouter une brebis
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Modal for Create/Edit */}
                <BrebisModal
                    isOpen={modalOpen}
                    onClose={closeModal}
                    onSave={editingBrebis ? handleUpdateBrebis : handleCreateBrebis}
                    brebis={editingBrebis}
                    title={editingBrebis ? 'Modifier la brebis' : 'Ajouter une nouvelle brebis'}
                />
            </div>
        </Layout>
    );
};

export default AdminDashboard;