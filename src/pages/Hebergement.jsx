import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import hebergementsData from '../data/hebergements.json';

function Hebergement() {
  const location = useLocation();
  const navigate = useNavigate();
  const [hebergements, setHebergements] = useState([]);
  const [filteredHebergements, setFilteredHebergements] = useState([]);
  const [selectedDestination, setSelectedDestination] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [selectedVoyage, setSelectedVoyage] = useState(null);

  useEffect(() => {
    setHebergements(hebergementsData.hebergements);
    setFilteredHebergements(hebergementsData.hebergements);
    
    // Récupérer le voyage sélectionné depuis la navigation
    if (location.state && location.state.selectedVoyage) {
      setSelectedVoyage(location.state.selectedVoyage);
      // Filtrer automatiquement par destination du voyage
      setSelectedDestination(location.state.selectedVoyage.destination);
    }
  }, [location]);

  useEffect(() => {
    let filtered = hebergements;

    // Filtrer par destination
    if (selectedDestination) {
      filtered = filtered.filter(h => h.destination === selectedDestination);
    }

    // Filtrer par type
    if (selectedType) {
      filtered = filtered.filter(h => h.type.includes(selectedType));
    }

    // Filtrer par prix
    filtered = filtered.filter(h => h.prix >= priceRange.min && h.prix <= priceRange.max);

    setFilteredHebergements(filtered);
  }, [selectedDestination, selectedType, priceRange, hebergements]);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <i 
        key={index} 
        className={`fa fa-star ${index < rating ? 'text-warning' : 'text-muted'}`} 
      />
    ));
  };

  const getUniqueDestinations = () => {
    return [...new Set(hebergements.map(h => h.destination))];
  };

  const getUniqueTypes = () => {
    return [...new Set(hebergements.map(h => h.type.split(' ')[0]))];
  };

  const handleReserver = (hebergement) => {
    if (selectedVoyage) {
      // Rediriger vers une page de confirmation avec voyage et hôtel
      navigate('/booking', { 
        state: { 
          selectedVoyage: selectedVoyage,
          selectedHebergement: hebergement,
          bookingType: 'voyage_hotel'
        } 
      });
    } else {
      // Réservation d'hôtel uniquement
      navigate('/booking', { 
        state: { 
          selectedHebergement: hebergement,
          bookingType: 'hebergement_seul'
        } 
      });
    }
  };

  return (
    <div>
      <div className="container-fluid bg-primary py-5 mb-5 hero-header">
        <div className="container py-5">
          <div className="row justify-content-center py-5">
            <div className="col-lg-10 pt-lg-5 mt-lg-5 text-center">
              <h1 className="display-3 text-white animated slideInDown">
                {selectedVoyage ? `Hébergements pour ${selectedVoyage.destination}` : 'Hébergements'}
              </h1>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center">
                  <li className="breadcrumb-item">
                    <a href="/">Home</a>
                  </li>
                  {selectedVoyage && (
                    <li className="breadcrumb-item">
                      <a href="/packages">Packages</a>
                    </li>
                  )}
                  <li className="breadcrumb-item text-white active" aria-current="page">
                    Hébergements
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Voyage sélectionné (si applicable) */}
      {selectedVoyage && (
        <div className="container-xxl py-3">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="bg-light p-4 rounded mb-4">
                  <div className="row align-items-center">
                    <div className="col-md-2">
                      <img 
                        src={selectedVoyage.image} 
                        alt={selectedVoyage.titre}
                        className="img-fluid rounded"
                      />
                    </div>
                    <div className="col-md-8">
                      <h5 className="text-primary mb-2">Voyage sélectionné: {selectedVoyage.titre}</h5>
                      <p className="mb-1">
                        <i className="fa fa-map-marker-alt text-primary me-2"></i>
                        Destination: {selectedVoyage.destination}
                      </p>
                      <p className="mb-1">
                        <i className="fa fa-calendar-alt text-primary me-2"></i>
                        Durée: {selectedVoyage.duree}
                      </p>
                      <p className="mb-0">
                        <i className="fa fa-dollar-sign text-primary me-2"></i>
                        Prix du voyage: ${selectedVoyage.prix} par personne
                      </p>
                    </div>
                    <div className="col-md-2 text-center">
                      <small className="text-muted">Sélectionnez un hébergement ci-dessous</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filtres */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <h6 className="section-title bg-white text-center text-primary px-3">
              Filtres
            </h6>
            <h1 className="mb-5">Trouvez votre hébergement idéal</h1>
          </div>
          
          <div className="row g-3 mb-5">
            <div className="col-md-3">
              <div className="form-floating">
                <select
                  className="form-select"
                  id="destination"
                  value={selectedDestination}
                  onChange={(e) => setSelectedDestination(e.target.value)}
                >
                  <option value="">Toutes les destinations</option>
                  {getUniqueDestinations().map(dest => (
                    <option key={dest} value={dest}>{dest}</option>
                  ))}
                </select>
                <label htmlFor="destination">Destination</label>
              </div>
            </div>
            <div className="col-md-3">
              <div className="form-floating">
                <select
                  className="form-select"
                  id="type"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  <option value="">Tous les types</option>
                  {getUniqueTypes().map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                <label htmlFor="type">Type d'hébergement</label>
              </div>
            </div>
            <div className="col-md-3">
              <div className="form-floating">
                <input
                  type="number"
                  className="form-control"
                  id="priceMin"
                  placeholder="Prix minimum"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, min: parseInt(e.target.value) || 0 }))}
                />
                <label htmlFor="priceMin">Prix minimum ($)</label>
              </div>
            </div>
            <div className="col-md-3">
              <div className="form-floating">
                <input
                  type="number"
                  className="form-control"
                  id="priceMax"
                  placeholder="Prix maximum"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, max: parseInt(e.target.value) || 1000 }))}
                />
                <label htmlFor="priceMax">Prix maximum ($)</label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Liste des hébergements */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-4">
            {filteredHebergements.length > 0 ? (
              filteredHebergements.map((hebergement) => (
                <div key={hebergement.id} className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                  <div className="package-item h-100">
                    <div className="overflow-hidden">
                      <img className="img-fluid" src={hebergement.image} alt={hebergement.nom} />
                    </div>
                    <div className="d-flex border-bottom">
                      <small className="flex-fill text-center border-end py-2">
                        <i className="fa fa-map-marker-alt text-primary me-2" />
                        {hebergement.destination}
                      </small>
                      <small className="flex-fill text-center border-end py-2">
                        <i className="fa fa-star text-primary me-2" />
                        {hebergement.nombreEtoiles} étoiles
                      </small>
                      <small className="flex-fill text-center py-2">
                        <i className="fa fa-check text-primary me-2" />
                        {hebergement.disponible ? 'Disponible' : 'Complet'}
                      </small>
                    </div>
                    <div className="text-center p-4 flex-grow-1 d-flex flex-column">
                      <h3 className="mb-0 text-primary">${hebergement.prix}/nuit</h3>
                      <div className="mb-3">
                        {renderStars(Math.floor(hebergement.note))}
                        <small className="text-muted ms-2">({hebergement.note})</small>
                      </div>
                      <h5 className="mb-2">{hebergement.nom}</h5>
                      <p className="text-muted mb-2">{hebergement.type}</p>
                      <p className="mb-3 flex-grow-1">
                        {hebergement.description}
                      </p>
                      
                      {/* Équipements */}
                      <div className="mb-3">
                        <small className="text-muted d-block mb-2">Équipements:</small>
                        <div className="d-flex flex-wrap gap-1">
                          {hebergement.amenities.slice(0, 4).map((amenity, index) => (
                            <span key={index} className="badge bg-light text-dark border">
                              {amenity}
                            </span>
                          ))}
                          {hebergement.amenities.length > 4 && (
                            <span className="badge bg-primary">
                              +{hebergement.amenities.length - 4} autres
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="d-flex justify-content-center mt-auto">
                        <button
                          className="btn btn-primary px-4"
                          onClick={() => handleReserver(hebergement)}
                          disabled={!hebergement.disponible}
                        >
                          {hebergement.disponible ? 'Réserver' : 'Non disponible'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center">
                <div className="bg-light p-5 rounded">
                  <i className="fa fa-search fa-3x text-primary mb-3"></i>
                  <h3>Aucun hébergement trouvé</h3>
                  <p className="text-muted">
                    Essayez de modifier vos critères de recherche pour voir plus d'options.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Section informations */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
              <div className="position-relative h-100">
                <img className="img-fluid position-absolute w-100 h-100 rounded" src="assets/img/about.jpg" alt="" style={{objectFit: 'cover'}} />
              </div>
            </div>
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
              <h6 className="section-title bg-white text-start text-primary pe-3">Nos Services</h6>
              <h1 className="mb-4">Des hébergements de qualité</h1>
              <p className="mb-4">
                Nous sélectionnons avec soin tous nos hébergements partenaires pour vous garantir 
                un séjour exceptionnel. Que vous recherchiez le luxe d'un hôtel 5 étoiles ou 
                l'authenticité d'une maison d'hôtes, nous avons l'hébergement qu'il vous faut.
              </p>
              <p className="mb-4">
                Tous nos hébergements sont visités et approuvés par notre équipe pour s'assurer 
                qu'ils répondent à nos standards de qualité et de service.
              </p>
              <div className="row gy-2 gx-4 mb-4">
                <div className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-check text-primary me-2"></i>
                    Hébergements certifiés
                  </p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-check text-primary me-2"></i>
                    Service client 24/7
                  </p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-check text-primary me-2"></i>
                    Annulation flexible
                  </p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-check text-primary me-2"></i>
                    Meilleurs prix garantis
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hebergement;
