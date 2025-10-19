import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isAuthenticated, isAdmin, logout, getCurrentUser } from '../../services/auth';
import './Header.css';

const Header: React.FC = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navigate = useNavigate();
    const authenticated = isAuthenticated();
    const admin = isAdmin();
    const user = getCurrentUser();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="header-logo">
                    
                    <div className="header-left-home">
                    <img src="/brebis_logo.jpg" alt="Brebis Invest" className="logo" />
                    <h1>Brebis Invest</h1>
                </div>
                </Link>

                <button 
                    className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
                    onClick={toggleMobileMenu}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <nav className={`header-nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
                    {authenticated ? (
                        <>
                            <Link 
                                to="/dashboard" 
                                className="nav-link"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Mon Espace
                            </Link>
                            <Link 
                                to="/brebis" 
                                className="nav-link"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Investir
                            </Link>
                            {admin && (
                                <Link 
                                    to="/admin/dashboard" 
                                    className="nav-link nav-link-admin"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Administration
                                </Link>
                            )}
                            <div className="nav-user">
                                <span className="user-name">{user?.nom}</span>
                                <button 
                                    onClick={() => {
                                        setMobileMenuOpen(false);
                                        handleLogout();
                                    }}
                                    className="btn btn-outline-light btn-sm"
                                   
                                >
                                    Déconnexion
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link 
                                to="/login" 
                                className="nav-link"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Connexion
                            </Link>
                            <Link 
                                to="/register" 
                                className="btn btn-gold btn-sm"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                S'inscrire
                            </Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;
