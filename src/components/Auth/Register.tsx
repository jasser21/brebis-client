import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register, isAuthenticated } from '../../services/auth';
import Layout from '../Layout/Layout';
import './Auth.css';

const Register: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Redirect if already authenticated
    React.useEffect(() => {
        if (isAuthenticated()) {
            navigate('/dashboard');
        }
    }, [navigate]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // Validation
        if (password !== confirmPassword) {
            setError('Les mots de passe ne correspondent pas');
            return;
        }

        if (password.length < 6) {
            setError('Le mot de passe doit contenir au moins 6 caractères');
            return;
        }

        setLoading(true);

        try {
            await register(name, email, password);
            // Registration successful, redirect to dashboard
            navigate('/dashboard');
        } catch (err: any) {
            const errorMsg = err.response?.data?.message || 
                           'Erreur lors de la création du compte';
            setError(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="auth-page">
                <div className="auth-container">
                    <div className="auth-card">
                        <div className="auth-header">
                            <div className="auth-logo-container">
                                <span className="auth-logo-icon">🐑</span>
                            </div>
                            <h2>Créer un compte</h2>
                            <p>Rejoignez Brebis Invest et commencez à investir</p>
                        </div>

                        {error && <div className="error-message">{error}</div>}

                        <form onSubmit={handleSubmit} className="auth-form">
                            <div className="form-group">
                                <label className="form-label">Nom complet</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Jean Dupont"
                                    required
                                    autoComplete="name"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-input"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="votre@email.com"
                                    required
                                    autoComplete="email"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Mot de passe</label>
                                <input
                                    type="password"
                                    className="form-input"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    minLength={8}
                                    autoComplete="new-password"
                                />
                                <small className="form-help">Minimum 8 caractères</small>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Confirmer le mot de passe</label>
                                <input
                                    type="password"
                                    className="form-input"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    minLength={8}
                                    autoComplete="new-password"
                                />
                            </div>

                            <button 
                                type="submit" 
                                className="btn btn-primary btn-lg auth-submit-btn" 
                                disabled={loading}
                            >
                                {loading ? 'Création...' : 'Créer mon compte'}
                            </button>
                        </form>

                        <div className="auth-footer">
                            <p>
                                Déjà un compte ?{' '}
                                <Link to="/login" className="auth-link">Se connecter</Link>
                            </p>
                            <p>
                                <Link to="/" className="auth-link">Retour à l'accueil</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Register;

