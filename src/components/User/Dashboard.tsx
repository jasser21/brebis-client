import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser } from '../../services/auth';
import { getUserInvestments } from '../../services/brebis';
import { Brebis, Investment } from '../../types';
import Layout from '../Layout/Layout';
import './Dashboard.css';

const UserDashboard: React.FC = () => {
    const [investments, setInvestments] = useState<Investment[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const user = getCurrentUser();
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
    useEffect(() => {
        fetchInvestments();
    }, []);

    const fetchInvestments = async () => {
        try {
            setLoading(true);
            const data = await getUserInvestments();
            setInvestments(data.investments);
        } catch (err: any) {
            setError('Erreur lors du chargement de vos investissements');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const calculateTotalInvested = () => {
        return investments.reduce((total, investment) => {
            return total + investment.montant;
        }, 0);
    };

    const completedInvestments = investments.filter(inv => inv.statut === 'confirme');
    const pendingInvestments = investments.filter(inv => inv.statut === 'en_attente');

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
            <div className="dashboard-page">
                <div className="container">
                    {/* Header */}
                    <div className="dashboard-header">
                        <div>
                            <h1>Bienvenue, {user?.nom}!</h1>
                            <p>Voici un aperçu de vos investissements</p>
                        </div>
                        <button 
                            className="btn btn-gold btn-lg"
                            onClick={() => navigate('/brebis')}
                        >
                            ➕ Ajouter une brebis
                        </button>
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    {/* Stats Cards */}
                    <div className="stats-cards">
                        <div className="stat-card">
                            <div className="stat-icon">🐑</div>
                            <div className="stat-info">
                                <div className="stat-value">{completedInvestments.length}</div>
                                <div className="stat-label">Brebis possédées</div>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon">💰</div>
                            <div className="stat-info">
                                <div className="stat-value">{calculateTotalInvested().toFixed(2)} €</div>
                                <div className="stat-label">Montant total investi</div>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon">⏳</div>
                            <div className="stat-info">
                                <div className="stat-value">{pendingInvestments.length}</div>
                                <div className="stat-label">Paiements en attente</div>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon">📈</div>
                            <div className="stat-info">
                                <div className="stat-value">
                                    {completedInvestments.length > 0 
                                        ? (calculateTotalInvested() * 0.15).toFixed(2) 
                                        : '0.00'} €
                                </div>
                                <div className="stat-label">Gains estimés (15%)</div>
                            </div>
                        </div>
                    </div>

                    {/* Investments Section */}
                    <div className="dashboard-section">
                        <div className="section-header">
                            <h2>Mes Investissements</h2>
                        </div>

                        {investments.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-icon">🐑</div>
                                <h3>Aucun investissement pour le moment</h3>
                                <p>Commencez votre aventure en investissant dans votre première brebis !</p>
                                <button 
                                    className="btn btn-primary btn-lg"
                                    onClick={() => navigate('/brebis')}
                                >
                                    Découvrir les brebis disponibles
                                </button>
                            </div>
                        ) : (
                            <div className="investments-grid">
                                {investments.map((investment) => {
                                    const brebis = typeof investment.brebis === 'string' ? null : investment.brebis;
                                    return (
                                        <div key={investment.id || investment._id} className="investment-card">
                                            {brebis && (
                                                <>
                                                    <div className="investment-image">
                                                        <img 
                                                            src={getImageUrl(brebis)}
                                                            alt={brebis.nom}
                                                        />
                                                        <span className={`status-badge status-${investment.statut}`}>
                                                            {investment.statut === 'confirme' ? '✓ Confirmé' : 
                                                             investment.statut === 'en_attente' ? '⏳ En attente' : 
                                                             '✗ Annulé'}
                                                        </span>
                                                    </div>
                                                    <div className="investment-details">
                                                        <h3>{brebis.nom}</h3>
                                                        <div className="investment-info">
                                                            <div className="info-row">
                                                                <span className="info-label">Montant:</span>
                                                                <span className="info-value">
                                                                    {investment.montant.toFixed(2)} €
                                                                </span>
                                                            </div>
                                                            <div className="info-row">
                                                                <span className="info-label">Date:</span>
                                                                <span className="info-value">
                                                                    {new Date(investment.dateInvestissement).toLocaleDateString('fr-FR')}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Recent Activities */}
                    <div className="dashboard-section">
                        <div className="section-header">
                            <h2>Activités récentes</h2>
                        </div>
                        <div className="activities-list">
                            {investments.slice(0, 5).map((investment) => {
                                const brebis = typeof investment.brebis === 'string' ? null : investment.brebis;
                                return (
                                    <div key={investment.id || investment._id} className="activity-item">
                                        <div className="activity-icon">
                                            {investment.statut === 'confirme' ? '✓' : 
                                             investment.statut === 'en_attente' ? '⏳' : '✗'}
                                        </div>
                                        <div className="activity-content">
                                            <div className="activity-title">
                                                Investissement dans {brebis?.nom || 'Brebis'}
                                            </div>
                                            <div className="activity-date">
                                                {new Date(investment.dateInvestissement).toLocaleString('fr-FR')}
                                            </div>
                                        </div>
                                        <div className="activity-amount">
                                            {investment.montant.toFixed(2)} €
                                        </div>
                                    </div>
                                );
                            })}
                            {investments.length === 0 && (
                                <p className="text-center text-light">Aucune activité récente</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default UserDashboard;
