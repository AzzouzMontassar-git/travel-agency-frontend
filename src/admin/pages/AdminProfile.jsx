import React, { useState, useEffect } from 'react';

function AdminProfile() {
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    avatar: '',
    role: '',
    dateCreation: '',
    lastLogin: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [tempData, setTempData] = useState({});

  useEffect(() => {
    // Charger les données du profil depuis localStorage
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    setProfileData({
      name: userData.name || 'Administrateur',
      email: userData.email || 'admin@travelagency.com',
      phone: userData.phone || '+33 1 23 45 67 89',
      avatar: userData.avatar || 'assets/img/team-1.jpg',
      role: userData.role || 'admin',
      dateCreation: userData.dateCreation || '2024-01-15',
      lastLogin: new Date().toLocaleDateString('fr-FR')
    });
  }, []);

  const handleEdit = () => {
    setTempData({ ...profileData });
    setIsEditing(true);
  };

  const handleCancel = () => {
    setTempData({});
    setIsEditing(false);
  };

  const handleSave = () => {
    setProfileData(tempData);
    
    // Mettre à jour localStorage
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    const updatedUser = { ...userData, ...tempData };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    
    setIsEditing(false);
    alert('Profil mis à jour avec succès !');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTempData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="container-fluid">
      <div className="d-sm-flex align-items-center justify-content-between mb-4">
        <h1 className="h3 mb-0 text-gray-800">Mon Profil</h1>
        <div>
          {!isEditing ? (
            <button 
              className="btn btn-primary btn-sm"
              onClick={handleEdit}
            >
              <i className="fa fa-edit me-1"></i>
              Modifier
            </button>
          ) : (
            <div className="btn-group">
              <button 
                className="btn btn-success btn-sm"
                onClick={handleSave}
              >
                <i className="fa fa-save me-1"></i>
                Sauvegarder
              </button>
              <button 
                className="btn btn-secondary btn-sm"
                onClick={handleCancel}
              >
                <i className="fa fa-times me-1"></i>
                Annuler
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="row">
        {/* Profil principal */}
        <div className="col-xl-4 col-lg-5">
          <div className="card shadow mb-4">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">Informations Personnelles</h6>
            </div>
            <div className="card-body text-center">
              <div className="mb-4">
                <img 
                  src={profileData.avatar} 
                  alt="Avatar Admin"
                  className="rounded-circle img-fluid"
                  style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                />
              </div>
              
              <h5 className="text-gray-800 mb-1">{profileData.name}</h5>
              <p className="text-muted mb-2">{profileData.role === 'admin' ? 'Administrateur' : profileData.role}</p>
              <p className="text-muted small mb-3">{profileData.email}</p>
              
              <div className="row text-center">
                <div className="col-6">
                  <div className="border-end">
                    <h6 className="text-primary mb-0">Depuis</h6>
                    <small className="text-muted">{new Date(profileData.dateCreation).toLocaleDateString('fr-FR')}</small>
                  </div>
                </div>
                <div className="col-6">
                  <h6 className="text-success mb-0">Dernière connexion</h6>
                  <small className="text-muted">{profileData.lastLogin}</small>
                </div>
              </div>
            </div>
          </div>

          {/* Statistiques rapides */}
          <div className="card shadow mb-4">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">Statistiques</h6>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-6 text-center border-end">
                  <h4 className="text-primary">145</h4>
                  <small className="text-muted">Réservations gérées</small>
                </div>
                <div className="col-6 text-center">
                  <h4 className="text-success">89</h4>
                  <small className="text-muted">Clients actifs</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Détails et modification */}
        <div className="col-xl-8 col-lg-7">
          <div className="card shadow mb-4">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">Détails du Profil</h6>
            </div>
            <div className="card-body">
              <form>
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Nom complet</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={isEditing ? tempData.name : profileData.name}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={isEditing ? tempData.email : profileData.email}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Téléphone</label>
                    <input
                      type="tel"
                      className="form-control"
                      name="phone"
                      value={isEditing ? tempData.phone : profileData.phone}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Rôle</label>
                    <select
                      className="form-control"
                      name="role"
                      value={isEditing ? tempData.role : profileData.role}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                    >
                      <option value="admin">Administrateur</option>
                      <option value="super-admin">Super Administrateur</option>
                      <option value="moderator">Modérateur</option>
                    </select>
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-12">
                    <label className="form-label">URL de l'avatar</label>
                    <input
                      type="url"
                      className="form-control"
                      name="avatar"
                      value={isEditing ? tempData.avatar : profileData.avatar}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      placeholder="https://example.com/avatar.jpg"
                    />
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Sécurité */}
          <div className="card shadow mb-4">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">Sécurité</h6>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <button className="btn btn-outline-warning btn-sm w-100 mb-2">
                    <i className="fa fa-key me-2"></i>
                    Changer le mot de passe
                  </button>
                </div>
                <div className="col-md-6">
                  <button className="btn btn-outline-info btn-sm w-100 mb-2">
                    <i className="fa fa-shield-alt me-2"></i>
                    Authentification 2FA
                  </button>
                </div>
              </div>
              
              <div className="alert alert-info mt-3">
                <i className="fa fa-info-circle me-2"></i>
                <strong>Conseil de sécurité :</strong> Changez votre mot de passe régulièrement et activez l'authentification à deux facteurs.
              </div>
            </div>
          </div>

          {/* Activité récente */}
          <div className="card shadow mb-4">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">Activité Récente</h6>
            </div>
            <div className="card-body">
              <div className="timeline">
                <div className="timeline-item mb-3">
                  <div className="d-flex">
                    <div className="me-3">
                      <div className="bg-primary rounded-circle p-2" style={{ width: '40px', height: '40px' }}>
                        <i className="fa fa-sign-in-alt text-white"></i>
                      </div>
                    </div>
                    <div>
                      <h6 className="mb-1">Connexion réussie</h6>
                      <small className="text-muted">Aujourd'hui à 09:30</small>
                    </div>
                  </div>
                </div>
                
                <div className="timeline-item mb-3">
                  <div className="d-flex">
                    <div className="me-3">
                      <div className="bg-success rounded-circle p-2" style={{ width: '40px', height: '40px' }}>
                        <i className="fa fa-check text-white"></i>
                      </div>
                    </div>
                    <div>
                      <h6 className="mb-1">Réservation approuvée</h6>
                      <small className="text-muted">Hier à 16:45</small>
                    </div>
                  </div>
                </div>
                
                <div className="timeline-item mb-3">
                  <div className="d-flex">
                    <div className="me-3">
                      <div className="bg-info rounded-circle p-2" style={{ width: '40px', height: '40px' }}>
                        <i className="fa fa-edit text-white"></i>
                      </div>
                    </div>
                    <div>
                      <h6 className="mb-1">Profil mis à jour</h6>
                      <small className="text-muted">Il y a 2 jours</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminProfile;
