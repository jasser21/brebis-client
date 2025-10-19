import React, { useState, useEffect } from 'react';
import {
    useStripe,
    useElements,
    CardElement,
    Elements
} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { Investment, Brebis, User } from '../../types';
import paymentService from '../../services/payment';
import './PaymentForm.css';

// Load Stripe with environment configuration
const stripePromise = loadStripe(
    process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || 
    process.env.REACT_APP_STRIPE_PUBLIC_KEY || 
    'pk_test_51234567890abcdef_test_key_here'
);

interface PaymentFormProps {
    investment: Investment;
    brebis: Brebis;
    user: User;
    onPaymentSuccess: () => void;
    onPaymentError: (error: string) => void;
    onCancel: () => void;
}

const PaymentFormInner: React.FC<PaymentFormProps> = ({
    investment,
    brebis,
    user,
    onPaymentSuccess,
    onPaymentError,
    onCancel
}) => {
    const stripe = useStripe();
    const elements = useElements();
    const [isProcessing, setIsProcessing] = useState(false);
    const [clientSecret, setClientSecret] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Create payment intent when component mounts
        const createPaymentIntent = async () => {
            try {
                const investmentId = investment.id || investment._id;
                if (!investmentId) {
                    setError('ID d\'investissement manquant');
                    return;
                }
                
                const { clientSecret } = await paymentService.createPaymentIntent(investmentId);
                setClientSecret(clientSecret);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erreur lors de la création du paiement');
                onPaymentError(err.response?.data?.message || 'Erreur lors de la création du paiement');
            }
        };

        createPaymentIntent();
    }, [investment, onPaymentError]);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        if (!stripe || !elements || !clientSecret) {
            return;
        }

        setIsProcessing(true);
        setError(null);

        const cardElement = elements.getElement(CardElement);
        if (!cardElement) {
            setError('Élément de carte non trouvé');
            setIsProcessing(false);
            return;
        }

        try {
            const { error: paymentError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: cardElement,
                    billing_details: {
                        name: user.nom,
                        email: user.email,
                    },
                }
            });

            if (paymentError) {
                setError(paymentError.message || 'Erreur de paiement');
                onPaymentError(paymentError.message || 'Erreur de paiement');
            } else if (paymentIntent.status === 'succeeded') {
                // Confirm payment on backend
                const investmentId = investment.id || investment._id!;
                const confirmation = await paymentService.confirmPayment(paymentIntent.id, investmentId);
                onPaymentSuccess();
            } else {
                setError('Le paiement n\'a pas été complété');
                onPaymentError('Le paiement n\'a pas été complété');
            }
        } catch (err: any) {
            setError(err.message || 'Erreur lors du traitement du paiement');
            onPaymentError(err.message || 'Erreur lors du traitement du paiement');
        } finally {
            setIsProcessing(false);
        }
    };

    const cardElementOptions = {
        style: {
            base: {
                fontSize: '16px',
                color: '#424770',
                '::placeholder': {
                    color: '#aab7c4',
                },
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            },
            invalid: {
                color: '#9e2146',
            },
        },
    };

    if (!clientSecret) {
        return (
            <div className="payment-loading">
                <div className="loading-spinner"></div>
                <p>Préparation du paiement...</p>
                {error && (
                    <div className="payment-error">
                        Erreur: {error}
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="payment-form-container">
            <div className="payment-header">
                <h2>Finaliser votre investissement</h2>
                <button className="close-btn" onClick={onCancel}>×</button>
            </div>

            <div className="payment-summary">
                <h3>Résumé de l'achat</h3>
                <div className="investment-details">
                    <div className="brebis-info">
                        <img 
                            src={brebis.image 
                                ? `http://localhost:5000/uploads/${brebis.image}` 
                                : '/default_sheep.png'
                            }
                            alt={brebis.nom}
                            className="brebis-thumbnail"
                        />
                        <div>
                            <h4>{brebis.nom}</h4>
                            <p>{brebis.description}</p>
                        </div>
                    </div>
                    <div className="price-breakdown">
                        <div className="price-row">
                            <span>Prix de la brebis:</span>
                            <span>{investment.montant} €</span>
                        </div>
                        <div className="price-row total">
                            <span>Total à payer:</span>
                            <span><strong>{investment.montant} €</strong></span>
                        </div>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="payment-form">
                <div className="card-element-container">
                    <label htmlFor="card-element">Informations de carte bancaire</label>
                    <CardElement 
                        id="card-element"
                        options={cardElementOptions}
                    />
                </div>

                {error && (
                    <div className="payment-error">
                        {error}
                    </div>
                )}

                <div className="payment-actions">
                    <button 
                        type="button" 
                        className="btn-secondary"
                        onClick={onCancel}
                        disabled={isProcessing}
                    >
                        Annuler
                    </button>
                    <button 
                        type="submit" 
                        className="btn-primary"
                        disabled={!stripe || isProcessing}
                    >
                        {isProcessing ? 'Traitement...' : `Payer ${investment.montant} €`}
                    </button>
                </div>
            </form>

            <div className="payment-security">
                <p>🔒 Paiement sécurisé par Stripe</p>
                <p>Vos informations de carte sont cryptées et sécurisées</p>
            </div>
        </div>
    );
};

// Wrapper component with Stripe Elements provider
const PaymentForm: React.FC<PaymentFormProps> = (props) => {
    return (
        <Elements stripe={stripePromise}>
            <PaymentFormInner {...props} />
        </Elements>
    );
};

export default PaymentForm;