import React, { useState, useEffect } from 'react';

const AdminStatistiques = () => {
  const [stats, setStats] = useState({
    voyages: { total: 0, actifs: 0, complets: 0 },
    reservations: { total: 0, confirmees: 0, enAttente: 0, annulees: 0 },
    clients: { total: 0, nouveaux: 0 },
    revenus: { total: 0, mois: 0, jour: 0 },
    destinations: [],
    reservationsParMois: []
  });

  useEffect(() => {
    // Simuler le chargement des données
    calculerStatistiques();
  }, []);

  const calculerStatistiques = () => {
    // Récupérer les données depuis localStorage
    const voyages = JSON.parse(localStorage.getItem('voyages') || '[]');
    const reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    const hebergements = JSON.parse(localStorage.getItem('hebergements') || '[]');

    // Calculer les statistiques des voyages
    const statsVoyages = {
      total: voyages.length,
      actifs: voyages.filter(v => v.statut === 'disponible').length,
      complets: voyages.filter(v => v.statut === 'complet').length
    };

    // Calculer les statistiques des réservations
    const statsReservations = {
      total: reservations.length,
      confirmees: reservations.filter(r => r.statut === 'confirmée').length,
      enAttente: reservations.filter(r => r.statut === 'en_attente').length,
      annulees: reservations.filter(r => r.statut === 'annulée').length
    };

    // Calculer les revenus
    const revenus = reservations
      .filter(r => r.statut === 'confirmée')
      .reduce((total, r) => total + (parseFloat(r.montant) || 0), 0);

    const aujourdhui = new Date();
    const debutMois = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), 1);
    const debutJour = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate());

    const revenusMois = reservations
      .filter(r => r.statut === 'confirmée' && new Date(r.dateReservation) >= debutMois)
      .reduce((total, r) => total + (parseFloat(r.montant) || 0), 0);

    const revenusJour = reservations
      .filter(r => r.statut === 'confirmée' && new Date(r.dateReservation) >= debutJour)
      .reduce((total, r) => total + (parseFloat(r.montant) || 0), 0);

    // Statistiques des destinations populaires
    const destinationsCount = {};
    reservations.forEach(r => {
      const destination = r.destination || r.voyage;
      if (destination) {
        destinationsCount[destination] = (destinationsCount[destination] || 0) + 1;
      }
    });

    const destinationsPopulaires = Object.entries(destinationsCount)
      .map(([nom, reservations]) => ({ nom, reservations }))
      .sort((a, b) => b.reservations - a.reservations)
      .slice(0, 5);

    // Réservations par mois (6 derniers mois)
    const reservationsParMois = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth() - i, 1);
      const moisSuivant = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth() - i + 1, 1);
      
      const reservationsMois = reservations.filter(r => {
        const dateRes = new Date(r.dateReservation);
        return dateRes >= date && dateRes < moisSuivant;
      });

      reservationsParMois.push({
        mois: date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }),
        reservations: reservationsMois.length,
        revenus: reservationsMois.reduce((total, r) => total + (parseFloat(r.montant) || 0), 0)
      });
    }

    setStats({
      voyages: statsVoyages,
      reservations: statsReservations,
      clients: { total: 25, nouveaux: 8 }, // Données simulées
      revenus: { total: revenus, mois: revenusMois, jour: revenusJour },
      destinations: destinationsPopulaires,
      reservationsParMois
    });
  };

  const formatMontant = (montant) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(montant);
  };

  return (
    <div className="admin-page-content">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fs-2 fw-bold text-gray-800">Statistiques</h1>
        <button 
          className="btn btn-primary"
          onClick={calculerStatistiques}
        >
          <i className="fas fa-sync-alt me-2"></i>
          Actualiser
        </button>
      </div>

      {/* Statistiques principales */}
      <div className="row mb-4">
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-primary shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col me-2">
                  <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                    Total Réservations
                  </div>
                  <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                    {stats.reservations.total}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fas fa-calendar-check fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-success shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col me-2">
                  <div className="text-xs font-weight-bold text-success text-uppercase mb-1">
                    Revenus Total
                  </div>
                  <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                    {formatMontant(stats.revenus.total)}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fas fa-euro-sign fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-info shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col me-2">
                  <div className="text-xs font-weight-bold text-info text-uppercase mb-1">
                    Revenus Mois
                  </div>
                  <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                    {formatMontant(stats.revenus.mois)}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fas fa-calendar fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-warning shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col me-2">
                  <div className="text-xs font-weight-bold text-warning text-uppercase mb-1">
                    Voyages Actifs
                  </div>
                  <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                    {stats.voyages.actifs}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fas fa-plane fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Graphique des réservations par mois */}
        <div className="col-lg-8 mb-4">
          <div className="card shadow">
            <div className="card-header py-3">
              <h6 className="mb-0 font-weight-bold text-primary">Évolution des Réservations (6 derniers mois)</h6>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Mois</th>
                      <th>Réservations</th>
                      <th>Revenus</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.reservationsParMois.map((mois, index) => (
                      <tr key={index}>
                        <td className="font-weight-bold">{mois.mois}</td>
                        <td>
                          <div className="d-flex align-items-center">
                            <div className="me-2">{mois.reservations}</div>
                            <div className="progress flex-fill" style={{height: '8px'}}>
                              <div 
                                className="progress-bar bg-primary" 
                                style={{width: `${(mois.reservations / Math.max(...stats.reservationsParMois.map(m => m.reservations))) * 100}%`}}
                              ></div>
                            </div>
                          </div>
                        </td>
                        <td className="text-success font-weight-bold">
                          {formatMontant(mois.revenus)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Destinations populaires */}
        <div className="col-lg-4 mb-4">
          <div className="card shadow">
            <div className="card-header py-3">
              <h6 className="mb-0 font-weight-bold text-primary">Destinations Populaires</h6>
            </div>
            <div className="card-body">
              {stats.destinations.length > 0 ? (
                stats.destinations.map((dest, index) => (
                  <div key={index} className="d-flex align-items-center mb-3">
                    <div className="me-3">
                      <span className="badge bg-primary">{index + 1}</span>
                    </div>
                    <div className="flex-grow-1">
                      <div className="font-weight-bold text-gray-800 mb-1">
                        {dest.nom}
                      </div>
                      <div className="progress" style={{height: '6px'}}>
                        <div 
                          className="progress-bar bg-info" 
                          style={{width: `${(dest.reservations / Math.max(...stats.destinations.map(d => d.reservations))) * 100}%`}}
                        ></div>
                      </div>
                    </div>
                    <div className="ms-3 text-sm text-gray-600">
                      {dest.reservations} rés.
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center text-gray-500 py-4">
                  <i className="fas fa-chart-bar fa-3x mb-3 opacity-50"></i>
                  <p>Aucune donnée disponible</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Détails des réservations */}
      <div className="row">
        <div className="col-lg-6 mb-4">
          <div className="card shadow">
            <div className="card-header py-3">
              <h6 className="mb-0 font-weight-bold text-primary">Statut des Réservations</h6>
            </div>
            <div className="card-body">
              <div className="row text-center">
                <div className="col-3">
                  <div className="text-xs font-weight-bold text-success text-uppercase mb-1">
                    Confirmées
                  </div>
                  <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                    {stats.reservations.confirmees}
                  </div>
                </div>
                <div className="col-3">
                  <div className="text-xs font-weight-bold text-warning text-uppercase mb-1">
                    En Attente
                  </div>
                  <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                    {stats.reservations.enAttente}
                  </div>
                </div>
                <div className="col-3">
                  <div className="text-xs font-weight-bold text-danger text-uppercase mb-1">
                    Annulées
                  </div>
                  <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                    {stats.reservations.annulees}
                  </div>
                </div>
                <div className="col-3">
                  <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                    Total
                  </div>
                  <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                    {stats.reservations.total}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6 mb-4">
          <div className="card shadow">
            <div className="card-header py-3">
              <h6 className="mb-0 font-weight-bold text-primary">Statut des Voyages</h6>
            </div>
            <div className="card-body">
              <div className="row text-center">
                <div className="col-4">
                  <div className="text-xs font-weight-bold text-success text-uppercase mb-1">
                    Disponibles
                  </div>
                  <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                    {stats.voyages.actifs}
                  </div>
                </div>
                <div className="col-4">
                  <div className="text-xs font-weight-bold text-danger text-uppercase mb-1">
                    Complets
                  </div>
                  <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                    {stats.voyages.complets}
                  </div>
                </div>
                <div className="col-4">
                  <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                    Total
                  </div>
                  <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                    {stats.voyages.total}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performances du jour */}
      <div className="card shadow mb-4">
        <div className="card-header py-3">
          <h6 className="mb-0 font-weight-bold text-primary">Performances du Jour</h6>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-3 text-center">
              <i className="fas fa-euro-sign fa-2x text-success mb-2"></i>
              <div className="text-xs font-weight-bold text-success text-uppercase mb-1">
                Revenus Aujourd'hui
              </div>
              <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                {formatMontant(stats.revenus.jour)}
              </div>
            </div>
            <div className="col-md-3 text-center">
              <i className="fas fa-users fa-2x text-info mb-2"></i>
              <div className="text-xs font-weight-bold text-info text-uppercase mb-1">
                Clients Total
              </div>
              <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                {stats.clients.total}
              </div>
            </div>
            <div className="col-md-3 text-center">
              <i className="fas fa-user-plus fa-2x text-warning mb-2"></i>
              <div className="text-xs font-weight-bold text-warning text-uppercase mb-1">
                Nouveaux Clients
              </div>
              <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                {stats.clients.nouveaux}
              </div>
            </div>
            <div className="col-md-3 text-center">
              <i className="fas fa-percentage fa-2x text-primary mb-2"></i>
              <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                Taux Conversion
              </div>
              <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                {stats.reservations.total > 0 ? ((stats.reservations.confirmees / stats.reservations.total) * 100).toFixed(1) : 0}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminStatistiques;
