import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const [bookingInfo, setBookingInfo] = useState(null);
  const [paymentData, setPaymentData] = useState({
    email: '',
    cardNumber: '',
    expiryDate: '',
    cvc: '',
    nameOnCard: '',
    country: 'Canada',
    postalCode: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [showGooglePay, setShowGooglePay] = useState(true);

  useEffect(() => {
    // Récupérer les informations de réservation depuis la navigation
    if (location.state?.reservationData) {
      setBookingInfo(location.state.reservationData);
      setPaymentData(prev => ({
        ...prev,
        email: location.state.reservationData.client?.email || ''
      }));
    } else {
      // Si pas d'informations de réservation, rediriger vers booking
      navigate('/booking');
    }
  }, [location, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Formatage spécial pour le numéro de carte
    if (name === 'cardNumber') {
      const formattedValue = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
      if (formattedValue.replace(/\s/g, '').length <= 16) {
        setPaymentData(prev => ({ ...prev, [name]: formattedValue }));
      }
    }
    // Formatage pour la date d'expiration
    else if (name === 'expiryDate') {
      const formattedValue = value.replace(/\D/g, '').replace(/^(\d{2})(\d{0,2})/, '$1/$2');
      if (formattedValue.length <= 5) {
        setPaymentData(prev => ({ ...prev, [name]: formattedValue }));
      }
    }
    // Formatage pour le CVC
    else if (name === 'cvc') {
      if (value.length <= 4 && /^\d*$/.test(value)) {
        setPaymentData(prev => ({ ...prev, [name]: value }));
      }
    }
    else {
      setPaymentData(prev => ({ ...prev, [name]: value }));
    }
  };

  const calculateTotal = () => {
    if (!bookingInfo) return 0;
    
    // Utiliser directement le montantTotal calculé dans Booking.jsx
    return bookingInfo.montantTotal || 0;
  };

  const handleGooglePayClick = () => {
    alert('Google Pay integration would be implemented here');
  };

  const handleCardPayment = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      // Simulation du traitement de paiement
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Ici vous intégreriez votre système de paiement réel (Stripe, PayPal, etc.)
      
      // Simuler le succès du paiement
      navigate('/booking-confirmation', {
        state: {
          bookingInfo,
          paymentInfo: {
            amount: calculateTotal(),
            method: 'card',
            transactionId: `TXN${Date.now()}`
          }
        }
      });
      
    } catch (error) {
      console.error('Erreur de paiement:', error);
      alert('Erreur lors du traitement du paiement. Veuillez réessayer.');
    } finally {
      setIsProcessing(false);
    }
  };

  const getCardType = (number) => {
    const num = number.replace(/\s/g, '');
    if (num.startsWith('4')) return 'visa';
    if (num.startsWith('5') || num.startsWith('2')) return 'mastercard';
    if (num.startsWith('3')) return 'amex';
    return '';
  };

  if (!bookingInfo) {
    return <div>Chargement...</div>;
  }

  return (
    <div>
      {/* Header */}
      <div className="container-fluid bg-primary py-5 mb-5 hero-header">
        <div className="container py-5">
          <div className="row justify-content-center py-5">
            <div className="col-lg-10 pt-lg-5 mt-lg-5 text-center">
              <h1 className="display-3 text-white animated slideInDown">
                Paiement
              </h1>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center">
                  <li className="breadcrumb-item">
                    <a href="/">Home</a>
                  </li>
                  <li className="breadcrumb-item">
                    <a href="/booking">Booking</a>
                  </li>
                  <li className="breadcrumb-item text-white active" aria-current="page">
                    Payment
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Form */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="bg-light rounded p-5">
                {/* Résumé de la commande */}
                <div className="mb-4">
                  <h4 className="mb-3">Résumé de votre réservation</h4>
                  <div className="border rounded p-3 mb-3">
                    {bookingInfo.voyage && (
                      <div className="d-flex justify-content-between mb-2">
                        <span>Voyage: {bookingInfo.voyage.titre}</span>
                        <span>${bookingInfo.voyage.prix} x {bookingInfo.nombrePersonnes}</span>
                      </div>
                    )}
                    {bookingInfo.hebergement && (
                      <div className="d-flex justify-content-between mb-2">
                        <span>Hébergement: {bookingInfo.hebergement.nom}</span>
                        <span>${bookingInfo.hebergement.prix} x {bookingInfo.hebergement.nombreNuits} nuits</span>
                      </div>
                    )}
                    <hr />
                    <div className="d-flex justify-content-between fw-bold">
                      <span>Total:</span>
                      <span>CA${calculateTotal()}</span>
                    </div>
                  </div>
                </div>

                {/* Google Pay Button */}
                {showGooglePay && (
                  <div className="mb-4">
                    <button 
                      className="btn btn-dark w-100 py-3 mb-3"
                      onClick={handleGooglePayClick}
                      style={{ backgroundColor: '#000', borderRadius: '4px' }}
                    >
                      <div className="d-flex align-items-center justify-content-center">
                        <span style={{ color: '#4285f4', fontWeight: 'bold', marginRight: '8px' }}>G</span>
                        <span style={{ fontWeight: 'normal' }}>Pay</span>
                      </div>
                    </button>
                    <div className="text-center text-muted mb-3">
                      Or pay with card
                    </div>
                  </div>
                )}

                {/* Card Payment Form */}
                <form onSubmit={handleCardPayment}>
                  {/* Email */}
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={paymentData.email}
                      onChange={handleInputChange}
                      style={{ backgroundColor: '#f5f5f5' }}
                      required
                    />
                  </div>

                  {/* Card Information */}
                  <div className="mb-3">
                    <label className="form-label">Card information</label>
                    <div className="position-relative">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="1234 1234 1234 1234"
                        name="cardNumber"
                        value={paymentData.cardNumber}
                        onChange={handleInputChange}
                        style={{ borderRadius: '4px 4px 0 0' }}
                        required
                      />
                      {/* Card Type Icons */}
                      <div className="position-absolute top-50 end-0 translate-middle-y pe-3">
                        <i className="fab fa-cc-visa text-primary me-1"></i>
                        <i className="fab fa-cc-mastercard text-warning me-1"></i>
                        <i className="fab fa-cc-amex text-info"></i>
                      </div>
                    </div>
                    <div className="row g-0">
                      <div className="col-6">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="MM / YY"
                          name="expiryDate"
                          value={paymentData.expiryDate}
                          onChange={handleInputChange}
                          style={{ borderRadius: '0 0 0 4px', borderTop: 'none', borderRight: '1px solid #ddd' }}
                          required
                        />
                      </div>
                      <div className="col-6">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="CVC"
                          name="cvc"
                          value={paymentData.cvc}
                          onChange={handleInputChange}
                          style={{ borderRadius: '0 0 4px 0', borderTop: 'none' }}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Name on card */}
                  <div className="mb-3">
                    <label htmlFor="nameOnCard" className="form-label">Name on card</label>
                    <input
                      type="text"
                      className="form-control"
                      id="nameOnCard"
                      name="nameOnCard"
                      value={paymentData.nameOnCard}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  {/* Country and Postal Code */}
                  <div className="mb-3">
                    <label htmlFor="country" className="form-label">Country or region</label>
                    <select
                      className="form-select mb-3"
                      id="country"
                      name="country"
                      value={paymentData.country}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="Canada">Canada</option>
                      <option value="United States">United States</option>
                      <option value="France">France</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Germany">Germany</option>
                    </select>
                    
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Postal code"
                      name="postalCode"
                      value={paymentData.postalCode}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  {/* Pay Button */}
                  <button
                    type="submit"
                    className="btn w-100 py-3 text-white"
                    style={{ backgroundColor: '#00d4aa', borderRadius: '4px' }}
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Processing...' : `Pay CA$${calculateTotal()}`}
                  </button>
                </form>

                {/* Security Notice */}
                <div className="text-center mt-3">
                  <small className="text-muted">
                    <i className="fa fa-lock me-1"></i>
                    Your payment information is secure and encrypted
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
