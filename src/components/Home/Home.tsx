import React from 'react';
import { useNavigate } from 'react-router-dom';
import { isAuthenticated } from '../../services/auth';
import Layout from '../Layout/Layout';
import './Home.css';

const Home: React.FC = () => {
    const navigate = useNavigate();
    const authenticated = isAuthenticated();

    const handleStartInvesting = () => {
        if (authenticated) {
            navigate('/brebis');
        } else {
            navigate('/register');
        }
    };

    return (
        <Layout>
            <div className="home-page">
                {/* Hero Section */}
                <section className="hero-section">
                    <div className="container">
                        <div className="hero-content">
                            <div className="hero-text">
                                <h1 className="hero-title">
                                    Investissez simplement dans l'élevage de brebis
                                </h1>
                                <p className="hero-description">
                                    Chaque brebis représente une part réelle du cheptel. 
                                    Participez à un projet agricole durable et rentable 
                                    tout en soutenant l'agriculture locale.
                                </p>
                                <button 
                                    onClick={handleStartInvesting} 
                                    className="btn btn-gold btn-lg cta-button"
                                >
                                    Je commence à investir
                                </button>
                                <p className="hero-subtext">
                                    Simple, sécurisé et transparent
                                </p>
                            </div>
                            <div className="hero-image">
                                <img 
                                    src="/brebishome.webp" 
                                    alt="Élevage de brebis" 
                                    className="hero-img"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="features-section">
                    <div className="container">
                        <h2 className="section-title text-center">Pourquoi Brebis Invest ?</h2>
                        <div className="features-grid">
                            <div className="feature-card">
                                <div className="feature-icon">🐑</div>
                                <h3>Investissement Simple</h3>
                                <p>Achetez votre part en quelques clics. Pas de démarches complexes, accessible à tous.</p>
                            </div>
                            <div className="feature-card">
                                <div className="feature-icon">💰</div>
                                <h3>Rendement Attractif</h3>
                                <p>Profitez des revenus générés par l'élevage et la vente des produits dérivés.</p>
                            </div>
                            <div className="feature-card">
                                <div className="feature-icon">🔒</div>
                                <h3>100% Sécurisé</h3>
                                <p>Paiements sécurisés par Stripe. Vos données sont protégées avec SSL/HTTPS.</p>
                            </div>
                            <div className="feature-card">
                                <div className="feature-icon">🌱</div>
                                <h3>Agriculture Durable</h3>
                                <p>Soutenez une agriculture responsable et respectueuse de l'environnement.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How It Works Section */}
                <section className="how-it-works-section">
                    <div className="container">
                        <h2 className="section-title text-center">Comment ça marche ?</h2>
                        <div className="steps-grid">
                            <div className="step-card">
                                <div className="step-number">1</div>
                                <h3>Créez votre compte</h3>
                                <p>Inscription gratuite et rapide en quelques secondes.</p>
                            </div>
                            <div className="step-card">
                                <div className="step-number">2</div>
                                <h3>Choisissez votre brebis</h3>
                                <p>Parcourez les brebis disponibles et sélectionnez celle qui vous convient.</p>
                            </div>
                            <div className="step-card">
                                <div className="step-number">3</div>
                                <h3>Investissez en toute sécurité</h3>
                                <p>Finalisez votre achat avec notre système de paiement sécurisé.</p>
                            </div>
                            <div className="step-card">
                                <div className="step-number">4</div>
                                <h3>Suivez votre investissement</h3>
                                <p>Accédez à votre espace personnel pour suivre vos brebis et vos gains.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="stats-section">
                    <div className="container">
                        <div className="stats-grid">
                            <div className="stat-card">
                                <div className="stat-number">1000+</div>
                                <div className="stat-label">Investisseurs</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-number">500+</div>
                                <div className="stat-label">Brebis</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-number">15%</div>
                                <div className="stat-label">Rendement Moyen</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-number">100%</div>
                                <div className="stat-label">Transparence</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="cta-section">
                    <div className="container">
                        <div className="cta-content">
                            <h2>Prêt à commencer votre aventure ?</h2>
                            <p>Rejoignez des centaines d'investisseurs et participez à l'aventure Brebis Invest dès aujourd'hui.</p>
                            <button 
                                onClick={handleStartInvesting} 
                                className="btn btn-gold btn-lg"
                            >
                                {authenticated ? 'Voir les brebis disponibles' : 'Créer mon compte gratuitement'}
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </Layout>
    );
};

export default Home;
