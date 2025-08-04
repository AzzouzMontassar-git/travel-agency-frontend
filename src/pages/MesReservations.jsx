import React, { useState, useEffect } from 'react';
import reservationsData from '../data/reservations.json';

function MesReservations() {
  const [reservations, setReservations] = useState([]);
  const [filteredReservations, setFilteredReservations] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  useEffect(() => {
    setReservations(reservationsData.reservations);
    setFilteredReservations(reservationsData.reservations);
  }, []);

  useEffect(() => {
    let filtered = reservations;

    if (statusFilter) {
      filtered = filtered.filter(r => r.statut === statusFilter);
    }

    if (typeFilter) {
      filtered = filtered.filter(r => r.type === typeFilter);
    }

    setFilteredReservations(filtered);
  }, [statusFilter, typeFilter, reservations]);

  const getStatusBadgeClass = (statut) => {
    switch (statut) {
      case 'confirmée':
        return 'bg-success';
      case 'en_attente':
        return 'bg-warning';
      case 'annulée':
        return 'bg-danger';
      case 'echoué':
        return 'bg-secondary';
      default:
        return 'bg-secondary';
    }
  };

  const getStatusText = (statut) => {
    switch (statut) {
      case 'confirmée':
        return 'Confirmée';
      case 'en_attente':
        return 'En attente';
      case 'annulée':
        return 'Annulée';
      case 'echoué':
        return 'Échoué';
      default:
        return statut;
    }
  };

  const handleCancelReservation = (reservationId) => {
    if (window.confirm('Êtes-vous sûr de vouloir annuler cette réservation ?')) {
      const updatedReservations = reservations.map(r => 
        r.id === reservationId ? { ...r, statut: 'annulée' } : r
      );
      setReservations(updatedReservations);
      alert('Réservation annulée avec succès');
    }
  };

  const calculateTotal = () => {
    return filteredReservations.reduce((total, r) => total + r.montantTotal, 0);
  };

  return (
    <div>
      {/* Hero Header */}
      <div className="container-fluid bg-primary py-5 mb-5 hero-header">
        <div className="container py-5">
          <div className="row justify-content-center py-5">
            <div className="col-lg-10 pt-lg-5 mt-lg-5 text-center">
              <h1 className="display-3 text-white animated slideInDown">
                Mes Réservations
              </h1>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center">
                  <li className="breadcrumb-item">
                    <a href="/">Home</a>
                  </li>
                  <li className="breadcrumb-item text-white active" aria-current="page">
                    Mes Réservations
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-4 mb-5">
            <div className="col-lg-3 col-md-6">
              <div className="bg-light rounded text-center p-4">
                <i className="fa fa-suitcase fa-2x text-primary mb-3"></i>
                <h4 className="mb-2">{reservations.length}</h4>
                <p className="text-muted mb-0">Total Réservations</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="bg-light rounded text-center p-4">
                <i className="fa fa-check-circle fa-2x text-success mb-3"></i>
                <h4 className="mb-2">{reservations.filter(r => r.statut === 'confirmée').length}</h4>
                <p className="text-muted mb-0">Confirmées</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="bg-light rounded text-center p-4">
                <i className="fa fa-clock fa-2x text-warning mb-3"></i>
                <h4 className="mb-2">{reservations.filter(r => r.statut === 'en_attente').length}</h4>
                <p className="text-muted mb-0">En Attente</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="bg-light rounded text-center p-4">
                <i className="fa fa-dollar-sign fa-2x text-primary mb-3"></i>
                <h4 className="mb-2">${calculateTotal().toFixed(2)}</h4>
                <p className="text-muted mb-0">Total Dépensé</p>
              </div>
            </div>
          </div>

          {/* Filtres */}
          <div className="row g-3 mb-5">
            <div className="col-md-6">
              <div className="form-floating">
                <select
                  className="form-select"
                  id="statusFilter"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="">Tous les statuts</option>
                  <option value="confirmée">Confirmée</option>
                  <option value="en_attente">En attente</option>
                  <option value="annulée">Annulée</option>
                  <option value="echoué">Échoué</option>
                </select>
                <label htmlFor="statusFilter">Filtrer par statut</label>
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-floating">
                <select
                  className="form-select"
                  id="typeFilter"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                >
                  <option value="">Tous les types</option>
                  <option value="voyage">Voyage</option>
                  <option value="hebergement">Hébergement</option>
                </select>
                <label htmlFor="typeFilter">Filtrer par type</label>
              </div>
            </div>
          </div>

          {/* Liste des réservations */}
          <div className="row">
            {filteredReservations.length > 0 ? (
              filteredReservations.map((reservation) => (
                <div key={reservation.id} className="col-12 mb-4">
                  <div className="bg-white rounded shadow p-4">
                    <div className="row align-items-center">
                      <div className="col-md-2">
                        <div className="text-center">
                          <h5 className="text-primary mb-1">#{reservation.id}</h5>
                          <small className="text-muted">
                            {new Date(reservation.dateReservation).toLocaleDateString('fr-FR')}
                          </small>
                        </div>
                      </div>
                      <div className="col-md-4">
                        {reservation.voyage && (
                          <div className="mb-2">
                            <h6 className="mb-1">
                              <i className="fa fa-plane text-primary me-2"></i>
                              {reservation.voyage.titre}
                            </h6>
                            <small className="text-muted">
                              <i className="fa fa-map-marker-alt me-1"></i>
                              {reservation.voyage.destination}
                            </small>
                          </div>
                        )}
                        {reservation.hebergement && (
                          <div className="mb-2">
                            <h6 className="mb-1">
                              <i className="fa fa-bed text-primary me-2"></i>
                              {reservation.hebergement.nom}
                            </h6>
                            <small className="text-muted">
                              <i className="fa fa-map-marker-alt me-1"></i>
                              {reservation.hebergement.destination || 'Hébergement'}
                              {reservation.hebergement.nombreNuits && 
                                ` - ${reservation.hebergement.nombreNuits} nuits`
                              }
                            </small>
                          </div>
                        )}
                        <small className="text-muted">
                          <i className="fa fa-users me-1"></i>
                          {reservation.nombrePersonnes} personne(s)
                        </small>
                      </div>
                      <div className="col-md-2">
                        <div className="text-center">
                          <h5 className="text-primary mb-1">
                            ${reservation.montantTotal.toFixed(2)}
                          </h5>
                          <small className="text-muted">Total</small>
                        </div>
                      </div>
                      <div className="col-md-2">
                        <div className="text-center">
                          <span className={`badge ${getStatusBadgeClass(reservation.statut)} px-3 py-2`}>
                            {getStatusText(reservation.statut)}
                          </span>
                        </div>
                      </div>
                      <div className="col-md-2">
                        <div className="text-center">
                          {reservation.statut === 'confirmée' && (
                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => handleCancelReservation(reservation.id)}
                            >
                              <i className="fa fa-times me-1"></i>
                              Annuler
                            </button>
                          )}
                          {reservation.statut === 'en_attente' && (
                            <small className="text-muted">
                              En cours de traitement
                            </small>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {/* Détails du client */}
                    <div className="row mt-3 pt-3 border-top">
                      <div className="col-md-12">
                        <small className="text-muted">
                          <strong>Client:</strong> {reservation.client.name} - 
                          <i className="fa fa-envelope ms-2 me-1"></i>{reservation.client.email}
                          {reservation.client.phone && (
                            <>
                              <i className="fa fa-phone ms-2 me-1"></i>{reservation.client.phone}
                            </>
                          )}
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center">
                <div className="bg-light p-5 rounded">
                  <i className="fa fa-suitcase fa-3x text-muted mb-3"></i>
                  <h3>Aucune réservation trouvée</h3>
                  <p className="text-muted mb-4">
                    Vous n'avez pas encore effectué de réservation ou aucune réservation ne correspond à vos critères.
                  </p>
                  <a href="/packages" className="btn btn-primary">
                    <i className="fa fa-search me-2"></i>
                    Découvrir nos voyages
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MesReservations;
