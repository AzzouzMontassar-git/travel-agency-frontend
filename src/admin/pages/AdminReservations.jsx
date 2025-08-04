import React, { useState, useEffect } from 'react';

function AdminReservations() {
  const [reservations, setReservations] = useState([]);
  const [filteredReservations, setFilteredReservations] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Données simulées
  useEffect(() => {
    const mockReservations = [
      {
        id: 1,
        client: { nom: 'Marie Dubois', email: 'marie.dubois@email.com', phone: '+33 1 23 45 67 89' },
        voyage: { titre: 'Paris - Rome', destination: 'Rome, Italie', prix: 1200 },
        dateReservation: '2024-01-15',
        dateVoyage: '2024-03-15',
        nombrePersonnes: 2,
        montantTotal: 2400,
        statut: 'confirmée',
        paiementStatut: 'payé',
        specialRequest: 'Chambre avec vue sur mer'
      },
      {
        id: 2,
        client: { nom: 'Jean Martin', email: 'jean.martin@email.com', phone: '+33 1 23 45 67 90' },
        voyage: { titre: 'Tokyo Adventure', destination: 'Tokyo, Japon', prix: 2500 },
        dateReservation: '2024-01-14',
        dateVoyage: '2024-04-20',
        nombrePersonnes: 1,
        montantTotal: 2500,
        statut: 'en_attente',
        paiementStatut: 'en_attente',
        specialRequest: ''
      },
      {
        id: 3,
        client: { nom: 'Sophie Laurent', email: 'sophie.laurent@email.com', phone: '+33 1 23 45 67 91' },
        voyage: { titre: 'Bali Paradise', destination: 'Bali, Indonésie', prix: 1800 },
        dateReservation: '2024-01-13',
        dateVoyage: '2024-05-10',
        nombrePersonnes: 2,
        montantTotal: 3600,
        statut: 'confirmée',
        paiementStatut: 'payé',
        specialRequest: 'Régime végétarien'
      },
      {
        id: 4,
        client: { nom: 'Pierre Moreau', email: 'pierre.moreau@email.com', phone: '+33 1 23 45 67 92' },
        voyage: { titre: 'New York City', destination: 'New York, USA', prix: 1500 },
        dateReservation: '2024-01-12',
        dateVoyage: '2024-02-25',
        nombrePersonnes: 3,
        montantTotal: 4500,
        statut: 'annulée',
        paiementStatut: 'remboursé',
        specialRequest: 'Proche des attractions touristiques'
      }
    ];
    setReservations(mockReservations);
    setFilteredReservations(mockReservations);
  }, []);

  useEffect(() => {
    let filtered = reservations.filter(reservation =>
      reservation.client.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reservation.voyage.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reservation.client.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (statusFilter) {
      filtered = filtered.filter(reservation => reservation.statut === statusFilter);
    }

    setFilteredReservations(filtered);
  }, [searchTerm, statusFilter, reservations]);

  const getStatutBadge = (statut) => {
    switch (statut) {
      case 'confirmée':
        return 'bg-success';
      case 'en_attente':
        return 'bg-warning text-dark';
      case 'annulée':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  };

  const getPaiementBadge = (statut) => {
    switch (statut) {
      case 'payé':
        return 'bg-success';
      case 'en_attente':
        return 'bg-warning text-dark';
      case 'remboursé':
        return 'bg-info';
      case 'échec':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  };

  const handleStatusChange = (reservationId, newStatus) => {
    setReservations(prev =>
      prev.map(res =>
        res.id === reservationId ? { ...res, statut: newStatus } : res
      )
    );
  };

  const handleViewDetails = (reservation) => {
    setSelectedReservation(reservation);
    setShowDetailModal(true);
  };

  const exportReservations = () => {
    // Logique d'export en CSV
    alert('Export des réservations en cours...');
  };

  return (
    <div>
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800">Gestion des Réservations</h1>
          <p className="mb-0 text-muted">Gérez toutes les réservations de vos clients</p>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-success" onClick={exportReservations}>
            <i className="fa fa-download me-2"></i>
            Exporter
          </button>
          <button className="btn btn-primary">
            <i className="fa fa-plus me-2"></i>
            Nouvelle réservation
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card border-left-primary shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                    Total Réservations
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    {reservations.length}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fa fa-calendar-check fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-left-warning shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs font-weight-bold text-warning text-uppercase mb-1">
                    En Attente
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    {reservations.filter(r => r.statut === 'en_attente').length}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fa fa-clock fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-left-success shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs font-weight-bold text-success text-uppercase mb-1">
                    Confirmées
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    {reservations.filter(r => r.statut === 'confirmée').length}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fa fa-check-circle fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-left-info shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs font-weight-bold text-info text-uppercase mb-1">
                    Revenus Totaux
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    €{reservations.reduce((sum, r) => sum + r.montantTotal, 0).toLocaleString()}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fa fa-euro-sign fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card shadow mb-4">
        <div className="card-body">
          <div className="row">
            <div className="col-md-6">
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Rechercher par nom, email ou voyage..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="btn btn-outline-secondary" type="button">
                  <i className="fa fa-search"></i>
                </button>
              </div>
            </div>
            <div className="col-md-3">
              <select 
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="">Tous les statuts</option>
                <option value="en_attente">En attente</option>
                <option value="confirmée">Confirmée</option>
                <option value="annulée">Annulée</option>
              </select>
            </div>
            <div className="col-md-3">
              <select className="form-select">
                <option value="">Toutes les dates</option>
                <option value="today">Aujourd'hui</option>
                <option value="week">Cette semaine</option>
                <option value="month">Ce mois</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Reservations Table */}
      <div className="card shadow">
        <div className="card-header py-3">
          <h6 className="m-0 font-weight-bold text-primary">
            Liste des Réservations ({filteredReservations.length})
          </h6>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Client</th>
                  <th>Voyage</th>
                  <th>Date Réservation</th>
                  <th>Date Voyage</th>
                  <th>Personnes</th>
                  <th>Montant</th>
                  <th>Statut</th>
                  <th>Paiement</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredReservations.map((reservation) => (
                  <tr key={reservation.id}>
                    <td>#{reservation.id}</td>
                    <td>
                      <div>
                        <strong>{reservation.client.nom}</strong>
                        <br />
                        <small className="text-muted">{reservation.client.email}</small>
                      </div>
                    </td>
                    <td>
                      <div>
                        <strong>{reservation.voyage.titre}</strong>
                        <br />
                        <small className="text-muted">{reservation.voyage.destination}</small>
                      </div>
                    </td>
                    <td>{new Date(reservation.dateReservation).toLocaleDateString('fr-FR')}</td>
                    <td>{new Date(reservation.dateVoyage).toLocaleDateString('fr-FR')}</td>
                    <td className="text-center">{reservation.nombrePersonnes}</td>
                    <td>
                      <strong className="text-success">€{reservation.montantTotal}</strong>
                    </td>
                    <td>
                      <select
                        className={`form-select form-select-sm badge ${getStatutBadge(reservation.statut)}`}
                        value={reservation.statut}
                        onChange={(e) => handleStatusChange(reservation.id, e.target.value)}
                        style={{ border: 'none', color: 'white' }}
                      >
                        <option value="en_attente">En attente</option>
                        <option value="confirmée">Confirmée</option>
                        <option value="annulée">Annulée</option>
                      </select>
                    </td>
                    <td>
                      <span className={`badge ${getPaiementBadge(reservation.paiementStatut)}`}>
                        {reservation.paiementStatut}
                      </span>
                    </td>
                    <td>
                      <div className="btn-group" role="group">
                        <button 
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => handleViewDetails(reservation)}
                        >
                          <i className="fa fa-eye"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-success">
                          <i className="fa fa-envelope"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-danger">
                          <i className="fa fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal de détails */}
      {showDetailModal && selectedReservation && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  Détails de la réservation #{selectedReservation.id}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowDetailModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <h6>Informations Client</h6>
                    <p><strong>Nom:</strong> {selectedReservation.client.nom}</p>
                    <p><strong>Email:</strong> {selectedReservation.client.email}</p>
                    <p><strong>Téléphone:</strong> {selectedReservation.client.phone}</p>
                  </div>
                  <div className="col-md-6">
                    <h6>Informations Voyage</h6>
                    <p><strong>Voyage:</strong> {selectedReservation.voyage.titre}</p>
                    <p><strong>Destination:</strong> {selectedReservation.voyage.destination}</p>
                    <p><strong>Prix unitaire:</strong> €{selectedReservation.voyage.prix}</p>
                  </div>
                  <div className="col-12">
                    <h6>Détails de la Réservation</h6>
                    <p><strong>Date de réservation:</strong> {new Date(selectedReservation.dateReservation).toLocaleDateString('fr-FR')}</p>
                    <p><strong>Date de voyage:</strong> {new Date(selectedReservation.dateVoyage).toLocaleDateString('fr-FR')}</p>
                    <p><strong>Nombre de personnes:</strong> {selectedReservation.nombrePersonnes}</p>
                    <p><strong>Montant total:</strong> €{selectedReservation.montantTotal}</p>
                    <p><strong>Statut:</strong> 
                      <span className={`badge ${getStatutBadge(selectedReservation.statut)} ms-2`}>
                        {selectedReservation.statut}
                      </span>
                    </p>
                    <p><strong>Statut paiement:</strong> 
                      <span className={`badge ${getPaiementBadge(selectedReservation.paiementStatut)} ms-2`}>
                        {selectedReservation.paiementStatut}
                      </span>
                    </p>
                    {selectedReservation.specialRequest && (
                      <p><strong>Demandes spéciales:</strong> {selectedReservation.specialRequest}</p>
                    )}
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowDetailModal(false)}>
                  Fermer
                </button>
                <button className="btn btn-primary">
                  Envoyer Email
                </button>
                <button className="btn btn-success">
                  Confirmer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .border-left-primary {
          border-left: 0.25rem solid #4e73df !important;
        }
        
        .border-left-success {
          border-left: 0.25rem solid #1cc88a !important;
        }
        
        .border-left-info {
          border-left: 0.25rem solid #36b9cc !important;
        }
        
        .border-left-warning {
          border-left: 0.25rem solid #f6c23e !important;
        }

        .text-xs {
          font-size: 0.7rem;
        }

        .font-weight-bold {
          font-weight: 700 !important;
        }

        .text-gray-800 {
          color: #5a5c69 !important;
        }

        .text-gray-300 {
          color: #dddfeb !important;
        }

        .card {
          box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15) !important;
          border: 1px solid #e3e6f0;
        }

        .table-hover tbody tr:hover {
          background-color: rgba(0, 0, 0, 0.05);
        }

        .modal {
          z-index: 1050;
        }
      `}</style>
    </div>
  );
}

export default AdminReservations;
