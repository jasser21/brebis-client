import React, { useState } from 'react';
import { Brebis, User, Investment } from '../../types';
import investmentService from '../../services/investment';
import PaymentForm from '../Payment/PaymentForm';
import './InvestmentModal.css';

interface InvestmentModalProps {
    brebis: Brebis;
    user: User;
    isOpen: boolean;
    onClose: () => void;
    onInvestmentSuccess: () => void;
}

const InvestmentModal: React.FC<InvestmentModalProps> = ({
    brebis,
    user,
    isOpen,
    onClose,
    onInvestmentSuccess
}) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [step, setStep] = useState<'confirmation' | 'processing' | 'payment' | 'success'>('confirmation');
    const [createdInvestment, setCreatedInvestment] = useState<Investment | null>(null);

    const handleConfirmInvestment = async () => {
        setIsLoading(true);
        setError(null);
        setStep('processing');

        try {
            const brebisId = brebis.id || brebis._id;
            
            if (!brebisId) {
                throw new Error('ID de brebis manquant');
            }
            
            const investment = await investmentService.createInvestment(brebisId);
            setCreatedInvestment(investment);
            setStep('payment');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erreur lors de la création de l\'investissement');
            setStep('confirmation');
        } finally {
            setIsLoading(false);
        }
    };

    const handlePaymentSuccess = () => {
        setStep('success');
        setTimeout(() => {
            onInvestmentSuccess();
            onClose();
            resetModal();
        }, 3000);
    };

    const handlePaymentError = (error: string) => {
        setError(error);
        setStep('confirmation'); // Go back to confirmation on payment error
    };

    const handlePaymentCancel = () => {
        setStep('confirmation'); // Go back to confirmation if payment is cancelled
    };

    const resetModal = () => {
        setStep('confirmation');
        setError(null);
        setIsLoading(false);
        setCreatedInvestment(null);
    };

    const handleClose = () => {
        if (!isLoading && step !== 'processing' && step !== 'payment') {
            resetModal();
            onClose();
        }
    };

    if (!isOpen) return null;

    // Si on est dans l'étape de paiement, afficher seulement le PaymentForm dans un modal séparé
    if (step === 'payment' && createdInvestment) {
        return (
            <div className="investment-modal-overlay">
                <PaymentForm
                    investment={createdInvestment}
                    brebis={brebis}
                    user={user}
                    onPaymentSuccess={handlePaymentSuccess}
                    onPaymentError={handlePaymentError}
                    onCancel={handlePaymentCancel}
                />
            </div>
        );
    }

    return (
        <div className="investment-modal-overlay" onClick={handleClose}>
            <div className="investment-modal" onClick={(e) => e.stopPropagation()}>
                
                {step === 'confirmation' && (
                    <>
                        <div className="investment-modal-header">
                            <h2>Confirmer l'investissement</h2>
                            <button 
                                className="close-btn" 
                                onClick={handleClose}
                                disabled={isLoading}
                            >
                                ×
                            </button>
                        </div>

                        <div className="investment-modal-content">
                            <div className="brebis-summary">
                                <div className="brebis-image">
                                    <img 
                                        src={brebis.image 
                                            ? `http://localhost:5000/uploads/${brebis.image}` 
                                            : '/default_sheep.png'
                                        }
                                        alt={brebis.nom}
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.src = '/default_sheep.png';
                                        }}
                                    />
                                </div>
                                <div className="brebis-info">
                                    <h3>{brebis.nom}</h3>
                                    <p className="brebis-description">{brebis.description}</p>
                                    <p className="brebis-price">Prix: <strong>{brebis.prix} €</strong></p>
                                </div>
                            </div>

                            <div className="investment-summary">
                                <h4>Résumé de l'investissement</h4>
                                <div className="summary-row">
                                    <span>Brebis:</span>
                                    <span>{brebis.nom}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Prix:</span>
                                    <span>{brebis.prix} €</span>
                                </div>
                                <div className="summary-row">
                                    <span>Investisseur:</span>
                                    <span>{user.nom}</span>
                                </div>
                                <div className="summary-row total">
                                    <span>Total à payer:</span>
                                    <span><strong>{brebis.prix} €</strong></span>
                                </div>
                            </div>

                            {error && (
                                <div className="error-message">
                                    {error}
                                </div>
                            )}

                            <div className="investment-actions">
                                <button 
                                    className="btn-secondary" 
                                    onClick={handleClose}
                                    disabled={isLoading}
                                >
                                    Annuler
                                </button>
                                <button 
                                    className="btn-primary" 
                                    onClick={handleConfirmInvestment}
                                    disabled={isLoading}
                                >
                                    {isLoading ? 'Traitement...' : 'Confirmer l\'investissement'}
                                </button>
                            </div>
                        </div>
                    </>
                )}

                {step === 'processing' && (
                    <div className="investment-processing">
                        <div className="processing-content">
                            <div className="loading-spinner"></div>
                            <h3>Création de votre investissement...</h3>
                            <p>Veuillez patienter pendant que nous traitons votre demande.</p>
                        </div>
                    </div>
                )}

                {step === 'success' && (
                    <div className="investment-success">
                        <div className="success-content">
                            <div className="success-icon">✓</div>
                            <h3>Paiement réussi ! 🎉</h3>
                            <p>Votre investissement dans <strong>{brebis.nom}</strong> est maintenant confirmé.</p>
                            <p className="next-steps">Vous pouvez voir vos investissements dans votre espace personnel</p>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default InvestmentModal;