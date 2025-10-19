import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h4>Brebis Invest</h4>
                        <p>Investissez simplement dans l'élevage de brebis. Chaque brebis représente une part réelle du cheptel.</p>
                    </div>
                    
                    <div className="footer-section">
                        <h4>Liens Rapides</h4>
                        <ul className="footer-links">
                            <li><a href="/">Accueil</a></li>
                            <li><a href="/brebis">Investir</a></li>
                            <li><a href="/about">À Propos</a></li>
                            <li><a href="/contact">Contact</a></li>
                        </ul>
                    </div>
                    
                    <div className="footer-section">
                        <h4>Informations</h4>
                        <ul className="footer-links">
                            <li><a href="/terms">Conditions d'utilisation</a></li>
                            <li><a href="/privacy">Politique de confidentialité</a></li>
                            <li><a href="/faq">FAQ</a></li>
                        </ul>
                    </div>
                </div>
                
                <div className="footer-bottom">
                    <p>&copy; {currentYear} Brebis Invest. Tous droits réservés.</p>
                    <p className="footer-secure">
                        <span className="secure-icon">🔒</span> Paiements sécurisés par Stripe
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
