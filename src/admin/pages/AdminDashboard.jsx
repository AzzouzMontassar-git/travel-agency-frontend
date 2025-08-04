import React, { useState, useEffect } from 'react';

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalReservations: 145,
    totalVoyages: 25,
    totalClients: 89,
    revenueMensuel: 45000,
    reservationsEnAttente: 12,
    voyagesActifs: 18
  });

  const [recentReservations, setRecentReservations] = useState([
    { id: 1, client: 'Marie Dubois', voyage: 'Paris - Rome', date: '2024-01-15', statut: 'confirmée', montant: 1200 },
    { id: 2, client: 'Jean Martin', voyage: 'Tokyo Adventure', date: '2024-01-14', statut: 'en_attente', montant: 2500 },
    { id: 3, client: 'Sophie Laurent', voyage: 'Bali Paradise', date: '2024-01-13', statut: 'confirmée', montant: 1800 },
    { id: 4, client: 'Pierre Moreau', voyage: 'New York City', date: '2024-01-12', statut: 'annulée', montant: 1500 }
  ]);

  const getStatutBadge = (statut) => {
    switch (statut) {
      case 'confirmée':
        return 'bg-success';
      case 'en_attente':
        return 'bg-warning';
      case 'annulée':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800">Dashboard</h1>
          <p className="mb-0 text-muted">Aperçu général de votre agence de voyage</p>
        </div>
        <div>
          <button className="btn btn-primary">
            <i className="fa fa-plus me-2"></i>
            Nouvelle réservation
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-primary shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                    Réservations Totales
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    {stats.totalReservations}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fa fa-calendar-check fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-success shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs font-weight-bold text-success text-uppercase mb-1">
                    Revenus Mensuels
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    €{stats.revenueMensuel.toLocaleString()}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fa fa-euro-sign fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-info shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs font-weight-bold text-info text-uppercase mb-1">
                    Voyages Actifs
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    {stats.voyagesActifs}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fa fa-plane fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-warning shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs font-weight-bold text-warning text-uppercase mb-1">
                    Clients Totaux
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    {stats.totalClients}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fa fa-users fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts and Tables Row */}
      <div className="row">
        {/* Recent Reservations */}
        <div className="col-lg-8 mb-4">
          <div className="card shadow">
            <div className="card-header py-3 d-flex justify-content-between align-items-center">
              <h6 className="m-0 font-weight-bold text-primary">Réservations Récentes</h6>
              <a href="/admin/reservations" className="btn btn-sm btn-primary">
                Voir tout
              </a>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Client</th>
                      <th>Voyage</th>
                      <th>Date</th>
                      <th>Statut</th>
                      <th>Montant</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentReservations.map((reservation) => (
                      <tr key={reservation.id}>
                        <td>#{reservation.id}</td>
                        <td>{reservation.client}</td>
                        <td>{reservation.voyage}</td>
                        <td>{new Date(reservation.date).toLocaleDateString('fr-FR')}</td>
                        <td>
                          <span className={`badge ${getStatutBadge(reservation.statut)}`}>
                            {reservation.statut}
                          </span>
                        </td>
                        <td>€{reservation.montant}</td>
                        <td>
                          <div className="btn-group" role="group">
                            <button className="btn btn-sm btn-outline-primary">
                              <i className="fa fa-eye"></i>
                            </button>
                            <button className="btn btn-sm btn-outline-secondary">
                              <i className="fa fa-edit"></i>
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
        </div>

        {/* Quick Actions */}
        <div className="col-lg-4 mb-4">
          <div className="card shadow">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">Actions Rapides</h6>
            </div>
            <div className="card-body">
              <div className="d-grid gap-2">
                <button className="btn btn-primary btn-block">
                  <i className="fa fa-plus me-2"></i>
                  Ajouter un voyage
                </button>
                <button className="btn btn-success btn-block">
                  <i className="fa fa-calendar-plus me-2"></i>
                  Nouvelle réservation
                </button>
                <button className="btn btn-info btn-block">
                  <i className="fa fa-hotel me-2"></i>
                  Ajouter hébergement
                </button>
                <button className="btn btn-warning btn-block">
                  <i className="fa fa-chart-line me-2"></i>
                  Voir statistiques
                </button>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="card shadow mt-4">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">Notifications</h6>
            </div>
            <div className="card-body">
              <div className="alert alert-warning d-flex align-items-center" role="alert">
                <i className="fa fa-exclamation-triangle me-2"></i>
                <div>
                  <strong>12</strong> réservations en attente de confirmation
                </div>
              </div>
              <div className="alert alert-info d-flex align-items-center" role="alert">
                <i className="fa fa-info-circle me-2"></i>
                <div>
                  <strong>3</strong> nouveaux avis clients à modérer
                </div>
              </div>
              <div className="alert alert-success d-flex align-items-center" role="alert">
                <i className="fa fa-check-circle me-2"></i>
                <div>
                  Sauvegarde automatique effectuée
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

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

        .btn-block {
          width: 100%;
        }

        .card {
          box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15) !important;
          border: 1px solid #e3e6f0;
        }

        .table-hover tbody tr:hover {
          background-color: rgba(0, 0, 0, 0.05);
        }
      `}</style>
    </div>
  );
}

export default AdminDashboard;
