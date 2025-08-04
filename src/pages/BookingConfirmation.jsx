import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function BookingConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const [bookingInfo, setBookingInfo] = useState(null);
  const [paymentInfo, setPaymentInfo] = useState(null);

  useEffect(() => {
    if (location.state?.bookingInfo && location.state?.paymentInfo) {
      setBookingInfo(location.state.bookingInfo);
      setPaymentInfo(location.state.paymentInfo);
    } else {
      // Si pas d'informations, rediriger vers home
      navigate('/');
    }
  }, [location, navigate]);

  const handlePrintConfirmation = () => {
    window.print();
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  if (!bookingInfo || !paymentInfo) {
    return <div>Chargement...</div>;
  }

  return (
    <div>
      {/* Header */}
      <div className="container-fluid bg-success py-5 mb-5 hero-header">
        <div className="container py-5">
          <div className="row justify-content-center py-5">
            <div className="col-lg-10 pt-lg-5 mt-lg-5 text-center">
              <h1 className="display-3 text-white animated slideInDown">
                <i className="fa fa-check-circle me-3"></i>
                Réservation Confirmée !
              </h1>
              <p className="fs-4 text-white mb-4 animated slideInDown">
                Merci pour votre réservation. Voici les détails de votre commande.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Details */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="bg-light rounded p-5">
                {/* Transaction Info */}
                <div className="text-center mb-4">
                  <h3 className="text-success mb-3">
                    <i className="fa fa-check-circle me-2"></i>
                    Paiement Réussi
                  </h3>
                  <p className="text-muted">Transaction ID: {paymentInfo.transactionId}</p>
                  <p className="text-muted">Date: {new Date().toLocaleDateString('fr-FR')}</p>
                </div>

                <hr />

                {/* Booking Details */}
                <div className="mb-4">
                  <h4 className="mb-3">Détails de la réservation</h4>
                  
                  {/* Personal Info */}
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <strong>Nom:</strong> {bookingInfo.name}
                    </div>
                    <div className="col-md-6">
                      <strong>Email:</strong> {bookingInfo.email}
                    </div>
                  </div>
                  
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <strong>Téléphone:</strong> {bookingInfo.phone}
                    </div>
                    <div className="col-md-6">
                      <strong>Date de réservation:</strong> {bookingInfo.dateReservation}
                    </div>
                  </div>

                  {/* Voyage Details */}
                  {bookingInfo.selectedVoyage && (
                    <div className="border rounded p-3 mb-3">
                      <h5 className="text-primary mb-2">
                        <i className="fa fa-plane me-2"></i>
                        Détails du Voyage
                      </h5>
                      <div className="row">
                        <div className="col-md-8">
                          <strong>{bookingInfo.selectedVoyage.titre}</strong>
                          <br />
                          <small className="text-muted">
                            Destination: {bookingInfo.selectedVoyage.destination}
                          </small>
                          <br />
                          <small className="text-muted">
                            Durée: {bookingInfo.selectedVoyage.duree}
                          </small>
                        </div>
                        <div className="col-md-4 text-end">
                          <strong>${bookingInfo.selectedVoyage.prix}</strong>
                          <br />
                          <small>x {bookingInfo.nombrePersonnes} personnes</small>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Hebergement Details */}
                  {bookingInfo.selectedHebergement && (
                    <div className="border rounded p-3 mb-3">
                      <h5 className="text-primary mb-2">
                        <i className="fa fa-bed me-2"></i>
                        Détails de l'Hébergement
                      </h5>
                      <div className="row">
                        <div className="col-md-8">
                          <strong>{bookingInfo.selectedHebergement.nom}</strong>
                          <br />
                          <small className="text-muted">
                            Type: {bookingInfo.selectedHebergement.type}
                          </small>
                          <br />
                          <small className="text-muted">
                            Localisation: {bookingInfo.selectedHebergement.localisation}
                          </small>
                        </div>
                        <div className="col-md-4 text-end">
                          <strong>${bookingInfo.selectedHebergement.prixParNuit}</strong>
                          <br />
                          <small>x {bookingInfo.nombreNuits} nuits</small>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Special Requests */}
                  {bookingInfo.specialRequest && (
                    <div className="border rounded p-3 mb-3">
                      <h5 className="text-primary mb-2">
                        <i className="fa fa-comment me-2"></i>
                        Demandes spéciales
                      </h5>
                      <p className="mb-0">{bookingInfo.specialRequest}</p>
                    </div>
                  )}
                </div>

                <hr />

                {/* Payment Summary */}
                <div className="mb-4">
                  <h4 className="mb-3">Résumé du paiement</h4>
                  <div className="d-flex justify-content-between">
                    <span>Méthode de paiement:</span>
                    <span className="text-capitalize">{paymentInfo.method}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>Statut:</span>
                    <span className="text-success">
                      <i className="fa fa-check me-1"></i>
                      Payé
                    </span>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between fw-bold fs-5">
                    <span>Total payé:</span>
                    <span>CA${paymentInfo.amount}</span>
                  </div>
                </div>

                <hr />

                {/* Next Steps */}
                <div className="mb-4">
                  <h4 className="mb-3">Prochaines étapes</h4>
                  <div className="alert alert-info">
                    <ul className="mb-0">
                      <li>Un email de confirmation a été envoyé à votre adresse email</li>
                      <li>Vous recevrez les détails de votre itinéraire 24-48h avant le départ</li>
                      <li>N'oubliez pas de vérifier vos documents de voyage</li>
                      <li>Pour toute question, contactez notre service client</li>
                    </ul>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="text-center">
                  <button 
                    className="btn btn-outline-primary me-3"
                    onClick={handlePrintConfirmation}
                  >
                    <i className="fa fa-print me-2"></i>
                    Imprimer la confirmation
                  </button>
                  <button 
                    className="btn btn-primary"
                    onClick={handleBackToHome}
                  >
                    <i className="fa fa-home me-2"></i>
                    Retour à l'accueil
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingConfirmation;
