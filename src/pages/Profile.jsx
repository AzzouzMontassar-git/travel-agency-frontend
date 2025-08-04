import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import reservationsData from '../data/reservations.json';

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [userReservations, setUserReservations] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    // Vérifier l'authentification
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    const userData = localStorage.getItem('user');

    if (!isAuthenticated || !userData) {
      navigate('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    setEditData(parsedUser);

    // Récupérer les réservations de l'utilisateur (simulation)
    const userReservationsList = reservationsData.reservations.filter(
      reservation => reservation.client.email === parsedUser.email
    );
    setUserReservations(userReservationsList);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    if (!isEditing) {
      setEditData(user);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = () => {
    // Mettre à jour les données utilisateur
    setUser(editData);
    localStorage.setItem('user', JSON.stringify(editData));
    setIsEditing(false);
    alert('Profil mis à jour avec succès !');
  };

  const getStatusBadgeClass = (statut) => {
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

  const getStatusText = (statut) => {
    switch (statut) {
      case 'confirmée':
        return 'Confirmée';
      case 'en_attente':
        return 'En attente';
      case 'annulée':
        return 'Annulée';
      default:
        return statut;
    }
  };

  if (!user) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Header */}
      <div className="container-fluid bg-primary py-5 mb-5 hero-header">
        <div className="container py-5">
          <div className="row justify-content-center py-5">
            <div className="col-lg-10 pt-lg-5 mt-lg-5 text-center">
              <h1 className="display-3 text-white animated slideInDown">
                Mon Profil
              </h1>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center">
                  <li className="breadcrumb-item">
                    <a href="/">Home</a>
                  </li>
                  <li className="breadcrumb-item text-white active" aria-current="page">
                    Profile
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-5">
            {/* Informations Personnelles */}
            <div className="col-lg-4">
              <div className="bg-light rounded p-4">
                <div className="text-center mb-4">
                  <img
                    src={user.avatar}
                    alt="Avatar"
                    className="rounded-circle mb-3"
                    style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                  />
                  <h4 className="text-primary">{user.name}</h4>
                  <p className="text-muted">{user.email}</p>
                  <span className="badge bg-primary">{user.role === 'user' ? 'Utilisateur' : 'Admin'}</span>
                </div>

                <div className="mb-4">
                  <h6 className="text-primary mb-3">Informations</h6>
                  {!isEditing ? (
                    <div>
                      <p><strong>Nom:</strong> {user.name}</p>
                      <p><strong>Email:</strong> {user.email}</p>
                      <p><strong>Téléphone:</strong> {user.phone || 'Non renseigné'}</p>
                      <p><strong>Date de naissance:</strong> {user.dateNaissance || 'Non renseignée'}</p>
                      <p><strong>Membre depuis:</strong> {user.dateInscription}</p>
                    </div>
                  ) : (
                    <div>
                      <div className="mb-3">
                        <label className="form-label">Nom</label>
                        <input
                          type="text"
                          className="form-control"
                          name="name"
                          value={editData.name}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                          type="email"
                          className="form-control"
                          name="email"
                          value={editData.email}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Téléphone</label>
                        <input
                          type="tel"
                          className="form-control"
                          name="phone"
                          value={editData.phone || ''}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Date de naissance</label>
                        <input
                          type="date"
                          className="form-control"
                          name="dateNaissance"
                          value={editData.dateNaissance || ''}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="d-grid gap-2">
                  {!isEditing ? (
                    <button className="btn btn-primary" onClick={handleEditToggle}>
                      <i className="fa fa-edit me-2"></i>
                      Modifier le profil
                    </button>
                  ) : (
                    <>
                      <button className="btn btn-success" onClick={handleSaveProfile}>
                        <i className="fa fa-save me-2"></i>
                        Sauvegarder
                      </button>
                      <button className="btn btn-secondary" onClick={handleEditToggle}>
                        <i className="fa fa-times me-2"></i>
                        Annuler
                      </button>
                    </>
                  )}
                  <button className="btn btn-outline-danger" onClick={handleLogout}>
                    <i className="fa fa-sign-out-alt me-2"></i>
                    Se déconnecter
                  </button>
                </div>
              </div>
            </div>

            {/* Tableau de Bord */}
            <div className="col-lg-8">
              {/* Statistiques */}
              <div className="row g-4 mb-4">
                <div className="col-md-4">
                  <div className="bg-primary text-white rounded text-center p-4">
                    <i className="fa fa-suitcase fa-2x mb-3"></i>
                    <h4>{userReservations.length}</h4>
                    <p className="mb-0">Réservations</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="bg-success text-white rounded text-center p-4">
                    <i className="fa fa-check-circle fa-2x mb-3"></i>
                    <h4>{userReservations.filter(r => r.statut === 'confirmée').length}</h4>
                    <p className="mb-0">Confirmées</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="bg-warning text-white rounded text-center p-4">
                    <i className="fa fa-dollar-sign fa-2x mb-3"></i>
                    <h4>${userReservations.reduce((total, r) => total + r.montantTotal, 0).toFixed(2)}</h4>
                    <p className="mb-0">Total Dépensé</p>
                  </div>
                </div>
              </div>

              {/* Actions Rapides */}
              <div className="bg-light rounded p-4 mb-4">
                <h5 className="text-primary mb-3">Actions Rapides</h5>
                <div className="row g-3">
                  <div className="col-md-4">
                    <button 
                      className="btn btn-outline-primary w-100"
                      onClick={() => navigate('/packages')}
                    >
                      <i className="fa fa-plane me-2"></i>
                      Nouveau Voyage
                    </button>
                  </div>
                  <div className="col-md-4">
                    <button 
                      className="btn btn-outline-primary w-100"
                      onClick={() => navigate('/hebergement')}
                    >
                      <i className="fa fa-bed me-2"></i>
                      Réserver Hôtel
                    </button>
                  </div>
                  <div className="col-md-4">
                    <button 
                      className="btn btn-outline-primary w-100"
                      onClick={() => navigate('/mes-reservations')}
                    >
                      <i className="fa fa-list me-2"></i>
                      Mes Réservations
                    </button>
                  </div>
                </div>
              </div>

              {/* Dernières Réservations */}
              <div className="bg-light rounded p-4">
                <h5 className="text-primary mb-3">Mes Dernières Réservations</h5>
                {userReservations.length > 0 ? (
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Type</th>
                          <th>Destination</th>
                          <th>Date</th>
                          <th>Montant</th>
                          <th>Statut</th>
                        </tr>
                      </thead>
                      <tbody>
                        {userReservations.slice(0, 5).map((reservation) => (
                          <tr key={reservation.id}>
                            <td>#{reservation.id}</td>
                            <td>
                              <i className={`fa ${reservation.voyage ? 'fa-plane' : 'fa-bed'} me-2`}></i>
                              {reservation.voyage ? 'Voyage' : 'Hébergement'}
                            </td>
                            <td>
                              {reservation.voyage ? reservation.voyage.destination : 
                               reservation.hebergement ? reservation.hebergement.destination : 'N/A'}
                            </td>
                            <td>
                              {new Date(reservation.dateReservation).toLocaleDateString('fr-FR')}
                            </td>
                            <td>${reservation.montantTotal.toFixed(2)}</td>
                            <td>
                              <span className={`badge ${getStatusBadgeClass(reservation.statut)}`}>
                                {getStatusText(reservation.statut)}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <i className="fa fa-suitcase fa-3x text-muted mb-3"></i>
                    <h6>Aucune réservation</h6>
                    <p className="text-muted">Commencez à explorer nos destinations !</p>
                    <button 
                      className="btn btn-primary"
                      onClick={() => navigate('/packages')}
                    >
                      Découvrir nos voyages
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
