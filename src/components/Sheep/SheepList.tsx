import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllBrebis } from '../../services/brebis';
import { logout, isAuthenticated, getCurrentUser } from '../../services/auth';
import { Brebis, User } from '../../types';
import InvestmentModal from '../Investment/InvestmentModal';
import './Sheep.css';

const SheepList: React.FC = () => {
    const [sheep, setSheep] = useState<Brebis[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [user, setUser] = useState<User | null>(null);
    const [selectedBrebis, setSelectedBrebis] = useState<Brebis | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (!isAuthenticated()) {
            navigate('/login');
            return;
        }
        fetchUserAndSheep();
    }, [navigate]);

    const fetchUserAndSheep = async () => {
        try {
            const [userData, sheepData] = await Promise.all([
                getCurrentUser(),
                getAllBrebis(true)
            ]);
            setUser(userData);
            setSheep(sheepData.brebis);
        } catch (err: any) {
            setError('Erreur lors du chargement des données');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
    };

    const handleInvest = (brebis: Brebis) => {
        if (!user) {
            setError('Utilisateur non connecté');
            return;
        }
        setSelectedBrebis(brebis);
        setIsModalOpen(true);
    };

    const handleInvestmentSuccess = () => {
        // Refresh the sheep list to update availability
        fetchUserAndSheep();
        setError(''); // Clear any previous errors
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedBrebis(null);
    };

    if (loading) {
        return <div className="loading">Chargement...</div>;
    }

    return (
        <div className="sheep-container">
            <header className="sheep-header">
                <div className="header-left">
                    <img src="/brebis_logo.jpg" alt="Brebis Invest" className="logo" />
                    <h1>Brebis Invest</h1>
                </div>
                <nav className="header-nav">
                    <button onClick={() => navigate('/profile')} className="nav-btn">
                        Mon espace
                    </button>
                    <button onClick={handleLogout} className="nav-btn logout">
                        Déconnexion
                    </button>
                </nav>
            </header>

            <main className="sheep-main">
                <section className="intro-section">
                    <h2>Brebis disponibles à l'investissement</h2>
                    <p>Choisissez votre brebis et participez au projet</p>
                </section>

                {error && <div className="error-message">{error}</div>}

                <div className="sheep-grid">
                    {sheep.length === 0 ? (
                        <p className="no-sheep">Aucune brebis disponible pour le moment</p>
                    ) : (
                        sheep.map((s) => {
                            // Simple URL construction
                            const imageUrl = s.image 
                                ? `http://localhost:5000/uploads/${s.image}` 
                                : '/default_sheep.png';
                            
                            return (
                                <div key={s._id || s.id} className="sheep-card">
                                    <div className="sheep-image">
                                        <img 
                                            src={imageUrl}
                                            alt={s.nom}
                                            onError={(e) => {
                                                const target = e.target as HTMLImageElement;
                                                target.src = '/default_sheep.png';
                                            }}
                                        />
                                        {!s.disponible && (
                                            <div className="sold-badge">Vendue</div>
                                        )}
                                    </div>
                                    <div className="sheep-info">
                                        <h3>{s.nom}</h3>
                                        <p className="description">{s.description}</p>
                                        <div className="price-section">
                                            <span className="price">{s.prix} €</span>
                                            {s.disponible && (
                                                <button
                                                    onClick={() => handleInvest(s)}
                                                    className="invest-btn"
                                                >
                                                    Investir
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </main>

            {/* Investment Modal */}
            {selectedBrebis && user && (
                <InvestmentModal
                    brebis={selectedBrebis}
                    user={user}
                    isOpen={isModalOpen}
                    onClose={closeModal}
                    onInvestmentSuccess={handleInvestmentSuccess}
                />
            )}
        </div>
    );
};

export default SheepList;
