import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedVoyage, setSelectedVoyage] = useState(null);
  const [selectedHebergement, setSelectedHebergement] = useState(null);
  const [bookingType, setBookingType] = useState('voyage'); // 'voyage', 'hebergement_seul', 'voyage_hotel'
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    dateReservation: '',
    nombrePersonnes: 1,
    nombreNuits: 1,
    specialRequest: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Récupérer les données depuis l'état de navigation
    if (location.state) {
      if (location.state.selectedVoyage) {
        setSelectedVoyage(location.state.selectedVoyage);
      }
      if (location.state.selectedHebergement) {
        setSelectedHebergement(location.state.selectedHebergement);
      }
      if (location.state.bookingType) {
        setBookingType(location.state.bookingType);
      }
    }
  }, [location]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Calculer le montant total selon le type de réservation
      let montantTotal = 0;
      let type = 'voyage';

      if (bookingType === 'voyage_hotel' && selectedVoyage && selectedHebergement) {
        montantTotal = (selectedVoyage.prix * parseInt(bookingData.nombrePersonnes)) + 
                       (selectedHebergement.prix * parseInt(bookingData.nombreNuits));
        type = 'voyage';
      } else if (bookingType === 'hebergement_seul' && selectedHebergement) {
        montantTotal = selectedHebergement.prix * parseInt(bookingData.nombreNuits);
        type = 'hebergement';
      } else if (selectedVoyage) {
        montantTotal = selectedVoyage.prix * parseInt(bookingData.nombrePersonnes);
        type = 'voyage';
      }

      // Créer la réservation selon votre structure de classe
      const newReservation = {
        id: Date.now(), // ID temporaire basé sur timestamp
        dateReservation: new Date().toISOString().split('T')[0],
        nombrePersonnes: parseInt(bookingData.nombrePersonnes),
        montantTotal: montantTotal,
        statut: 'en_attente', // Enum: en_attente, confirmée, annulée, echoué
        type: type,
        voyage: selectedVoyage,
        hebergement: selectedHebergement ? {
          ...selectedHebergement,
          nombreNuits: parseInt(bookingData.nombreNuits)
        } : null,
        client: {
          name: bookingData.name,
          email: bookingData.email,
          phone: bookingData.phone,
          dateReservation: bookingData.dateReservation,
          specialRequest: bookingData.specialRequest
        }
      };

      // Ici, vous pouvez envoyer les données à votre backend
      console.log('Nouvelle réservation:', newReservation);
      
      // Simuler l'envoi au backend
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Rediriger vers la page de paiement avec les données de réservation
      navigate('/payment', { 
        state: { 
          reservationData: newReservation,
          bookingData: bookingData,
          selectedVoyage: selectedVoyage,
          selectedHebergement: selectedHebergement,
          bookingType: bookingType
        } 
      });
      
    } catch (error) {
      console.error('Erreur lors de la réservation:', error);
      alert('Une erreur s\'est produite lors de la réservation. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
        <div className="container-fluid bg-primary py-5 mb-5 hero-header">
    <div className="container py-5">
      <div className="row justify-content-center py-5">
        <div className="col-lg-10 pt-lg-5 mt-lg-5 text-center">
          <h1 className="display-3 text-white animated slideInDown">Booking</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li
                className="breadcrumb-item text-white active"
                aria-current="page"
              >
                Booking
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </div>

      {/* Section Voyage Sélectionné */}
      {selectedVoyage && (
        <div className="container-xxl py-3">
          <div className="container">
            <div className="text-center mb-4">
              <h6 className="section-title bg-white text-center text-primary px-3">
                Voyage Sélectionné
              </h6>
              <h3 className="mb-3">{selectedVoyage.titre}</h3>
            </div>
            <div className="row g-4 align-items-center">
              <div className="col-md-6">
                <img 
                  src={selectedVoyage.image} 
                  alt={selectedVoyage.titre}
                  className="img-fluid rounded shadow"
                />
              </div>
              <div className="col-md-6">
                <div className="bg-light p-4 rounded">
                  <h5 className="text-primary mb-3">Détails du voyage</h5>
                  <div className="row">
                    <div className="col-sm-6">
                      <p><strong>Destination:</strong> {selectedVoyage.destination}</p>
                      <p><strong>Durée:</strong> {selectedVoyage.duree}</p>
                      <p><strong>Transport:</strong> {selectedVoyage.typeTransport}</p>
                    </div>
                    <div className="col-sm-6">
                      <p><strong>Prix par personne:</strong> <span className="text-primary">${selectedVoyage.prix}</span></p>
                      <p><strong>Places disponibles:</strong> {selectedVoyage.placesDisponibles}</p>
                      <p><strong>Note:</strong> 
                        {[...Array(selectedVoyage.note)].map((_, i) => (
                          <i key={i} className="fa fa-star text-warning ms-1"></i>
                        ))}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3"><strong>Description:</strong> {selectedVoyage.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Section Hébergement Sélectionné */}
      {selectedHebergement && (
        <div className="container-xxl py-3">
          <div className="container">
            <div className="text-center mb-4">
              <h6 className="section-title bg-white text-center text-primary px-3">
                Hébergement Sélectionné
              </h6>
              <h3 className="mb-3">{selectedHebergement.nom}</h3>
            </div>
            <div className="row g-4 align-items-center">
              <div className="col-md-6">
                <img 
                  src={selectedHebergement.image} 
                  alt={selectedHebergement.nom}
                  className="img-fluid rounded shadow"
                />
              </div>
              <div className="col-md-6">
                <div className="bg-light p-4 rounded">
                  <h5 className="text-primary mb-3">Détails de l'hébergement</h5>
                  <div className="row">
                    <div className="col-sm-6">
                      <p><strong>Type:</strong> {selectedHebergement.type}</p>
                      <p><strong>Adresse:</strong> {selectedHebergement.adresse}</p>
                      <p><strong>Étoiles:</strong> {selectedHebergement.nombreEtoiles}⭐</p>
                    </div>
                    <div className="col-sm-6">
                      <p><strong>Prix par nuit:</strong> <span className="text-primary">${selectedHebergement.prix}</span></p>
                      <p><strong>Note:</strong> <span className="text-warning">{selectedHebergement.note}/5</span></p>
                      <p><strong>Disponible:</strong> {selectedHebergement.disponible ? 'Oui' : 'Non'}</p>
                    </div>
                  </div>
                  <p className="mt-3"><strong>Description:</strong> {selectedHebergement.description}</p>
                  <div className="mt-3">
                    <strong>Équipements:</strong>
                    <div className="d-flex flex-wrap gap-1 mt-2">
                      {selectedHebergement.amenities.map((amenity, index) => (
                        <span key={index} className="badge bg-primary">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Process Start */}
      <div className="container-xxl py-5">
      <div className="container">
        <div className="text-center pb-4 wow fadeInUp" data-wow-delay="0.1s">
          <h6 className="section-title bg-white text-center text-primary px-3">
            Process
          </h6>
          <h1 className="mb-5">3 Easy Steps</h1>
        </div>
        <div className="row gy-5 gx-4 justify-content-center">
          <div
            className="col-lg-4 col-sm-6 text-center pt-4 wow fadeInUp"
            data-wow-delay="0.1s"
          >
            <div className="position-relative border border-primary pt-5 pb-4 px-4">
              <div
                className="d-inline-flex align-items-center justify-content-center bg-primary rounded-circle position-absolute top-0 start-50 translate-middle shadow"
                style={{ width: 100, height: 100 }}
              >
                <i className="fa fa-globe fa-3x text-white" />
              </div>
              <h5 className="mt-4">Choose A Destination</h5>
              <hr className="w-25 mx-auto bg-primary mb-1" />
              <hr className="w-50 mx-auto bg-primary mt-0" />
              <p className="mb-0">
                Tempor erat elitr rebum clita dolor diam ipsum sit diam amet
                diam eos erat ipsum et lorem et sit sed stet lorem sit
              </p>
            </div>
          </div>
          <div
            className="col-lg-4 col-sm-6 text-center pt-4 wow fadeInUp"
            data-wow-delay="0.3s"
          >
            <div className="position-relative border border-primary pt-5 pb-4 px-4">
              <div
                className="d-inline-flex align-items-center justify-content-center bg-primary rounded-circle position-absolute top-0 start-50 translate-middle shadow"
                style={{ width: 100, height: 100 }}
              >
                <i className="fa fa-dollar-sign fa-3x text-white" />
              </div>
              <h5 className="mt-4">Pay Online</h5>
              <hr className="w-25 mx-auto bg-primary mb-1" />
              <hr className="w-50 mx-auto bg-primary mt-0" />
              <p className="mb-0">
                Tempor erat elitr rebum clita dolor diam ipsum sit diam amet
                diam eos erat ipsum et lorem et sit sed stet lorem sit
              </p>
            </div>
          </div>
          <div
            className="col-lg-4 col-sm-6 text-center pt-4 wow fadeInUp"
            data-wow-delay="0.5s"
          >
            <div className="position-relative border border-primary pt-5 pb-4 px-4">
              <div
                className="d-inline-flex align-items-center justify-content-center bg-primary rounded-circle position-absolute top-0 start-50 translate-middle shadow"
                style={{ width: 100, height: 100 }}
              >
                <i className="fa fa-plane fa-3x text-white" />
              </div>
              <h5 className="mt-4">Fly Today</h5>
              <hr className="w-25 mx-auto bg-primary mb-1" />
              <hr className="w-50 mx-auto bg-primary mt-0" />
              <p className="mb-0">
                Tempor erat elitr rebum clita dolor diam ipsum sit diam amet
                diam eos erat ipsum et lorem et sit sed stet lorem sit
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Process Start */}
    {/* Booking Start */}
    <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
      <div className="container">
        <div className="booking p-5">
          <div className="row g-5 align-items-center">
            <div className="col-md-6 text-white">
              <h6 className="text-white text-uppercase">Booking</h6>
              <h1 className="text-white mb-4">Online Booking</h1>
              <p className="mb-4">
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit.
                Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit.
              </p>
              <p className="mb-4">
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit.
                Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit,
                sed stet lorem sit clita duo justo magna dolore erat amet
              </p>
              <button className="btn btn-outline-light py-3 px-5 mt-2" type="button">
                Read More
              </button>
            </div>
            <div className="col-md-6">
              <h1 className="text-white mb-4">
                {selectedVoyage ? `Réserver - ${selectedVoyage.titre}` : 'Book A Tour'}
              </h1>
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="text"
                        className="form-control bg-transparent"
                        id="name"
                        name="name"
                        placeholder="Your Name"
                        value={bookingData.name}
                        onChange={handleInputChange}
                        required
                      />
                      <label htmlFor="name">Your Name</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="email"
                        className="form-control bg-transparent"
                        id="email"
                        name="email"
                        placeholder="Your Email"
                        value={bookingData.email}
                        onChange={handleInputChange}
                        required
                      />
                      <label htmlFor="email">Your Email</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="tel"
                        className="form-control bg-transparent"
                        id="phone"
                        name="phone"
                        placeholder="Your Phone"
                        value={bookingData.phone}
                        onChange={handleInputChange}
                        required
                      />
                      <label htmlFor="phone">Phone Number</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="date"
                        className="form-control bg-transparent"
                        id="dateReservation"
                        name="dateReservation"
                        value={bookingData.dateReservation}
                        onChange={handleInputChange}
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                      <label htmlFor="dateReservation">Travel Date</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <select
                        className="form-select bg-transparent"
                        id="nombrePersonnes"
                        name="nombrePersonnes"
                        value={bookingData.nombrePersonnes}
                        onChange={handleInputChange}
                        required
                      >
                        <option value={1}>1 Person</option>
                        <option value={2}>2 Persons</option>
                        <option value={3}>3 Persons</option>
                        <option value={4}>4 Persons</option>
                        <option value={5}>5+ Persons</option>
                      </select>
                      <label htmlFor="nombrePersonnes">Number of Travelers</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="text"
                        className="form-control bg-transparent"
                        value={selectedVoyage ? `${selectedVoyage.destination} - ${selectedVoyage.titre}` : (selectedHebergement ? selectedHebergement.destination : '')}
                        placeholder={selectedVoyage ? selectedVoyage.destination : (selectedHebergement ? selectedHebergement.destination : 'Select from packages')}
                        readOnly
                      />
                      <label>Selected Destination</label>
                    </div>
                  </div>
                  {selectedHebergement && (
                    <div className="col-md-6">
                      <div className="form-floating">
                        <select
                          className="form-select bg-transparent"
                          id="nombreNuits"
                          name="nombreNuits"
                          value={bookingData.nombreNuits}
                          onChange={handleInputChange}
                          required
                        >
                          <option value={1}>1 Nuit</option>
                          <option value={2}>2 Nuits</option>
                          <option value={3}>3 Nuits</option>
                          <option value={4}>4 Nuits</option>
                          <option value={5}>5 Nuits</option>
                          <option value={7}>1 Semaine</option>
                          <option value={14}>2 Semaines</option>
                        </select>
                        <label htmlFor="nombreNuits">Number of Nights</label>
                      </div>
                    </div>
                  )}
                  {(selectedVoyage || selectedHebergement) && (
                    <div className="col-12">
                      <div className="alert alert-info">
                        <strong>Total Price: ${
                          (() => {
                            let total = 0;
                            if (selectedVoyage) {
                              total += selectedVoyage.prix * parseInt(bookingData.nombrePersonnes);
                            }
                            if (selectedHebergement) {
                              total += selectedHebergement.prix * parseInt(bookingData.nombreNuits);
                            }
                            return total.toFixed(2);
                          })()
                        }</strong>
                        <br />
                        <small>
                          {selectedVoyage && `Voyage: $${selectedVoyage.prix} x ${bookingData.nombrePersonnes} person(s) = $${(selectedVoyage.prix * parseInt(bookingData.nombrePersonnes)).toFixed(2)}`}
                          {selectedVoyage && selectedHebergement && <br />}
                          {selectedHebergement && `Hébergement: $${selectedHebergement.prix} x ${bookingData.nombreNuits} night(s) = $${(selectedHebergement.prix * parseInt(bookingData.nombreNuits)).toFixed(2)}`}
                        </small>
                      </div>
                    </div>
                  )}
                  <div className="col-12">
                    <div className="form-floating">
                      <textarea
                        className="form-control bg-transparent"
                        placeholder="Special Request"
                        id="specialRequest"
                        name="specialRequest"
                        style={{ height: 100 }}
                        value={bookingData.specialRequest}
                        onChange={handleInputChange}
                      />
                      <label htmlFor="specialRequest">Special Request</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <button
                      className="btn btn-outline-light w-100 py-3"
                      type="submit"
                      disabled={isSubmitting || (!selectedVoyage && !selectedHebergement)}
                    >
                      {isSubmitting ? (
                        <>
                          <i className="fa fa-spinner fa-spin me-2"></i>
                          Processing...
                        </>
                      ) : (
                        <>
                          <i className="fa fa-credit-card me-2"></i>
                          {(selectedVoyage || selectedHebergement) ? 'Confirm Booking' : 'Select a Package or Hotel First'}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Booking Start */}
    </div>
  )
}

export default Booking
