import React, { useState, useEffect } from 'react';

const AdminAvis = () => {
  const [avis, setAvis] = useState([]);
  const [editingAvis, setEditingAvis] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Charger les avis depuis localStorage ou données par défaut
  useEffect(() => {
    const savedAvis = localStorage.getItem('avis');
    if (savedAvis) {
      setAvis(JSON.parse(savedAvis));
    } else {
      // Données par défaut
      const defaultAvis = [
        {
          id: 1,
          nom: "Sophie Martin",
          email: "sophie.martin@email.com",
          voyage: "Paris - Rome",
          note: 5,
          commentaire: "Voyage exceptionnel ! Service impeccable et guides très professionnels.",
          date: "2024-01-15",
          statut: "approuvé"
        },
        {
          id: 2,
          nom: "Jean Dupont",
          email: "jean.dupont@email.com",
          voyage: "Tokyo Adventure",
          note: 4,
          commentaire: "Très belle expérience, quelques petits problèmes de logistique mais globalement satisfait.",
          date: "2024-01-10",
          statut: "en_attente"
        },
        {
          id: 3,
          nom: "Marie Dubois",
          email: "marie.dubois@email.com",
          voyage: "Safari Kenya",
          note: 5,
          commentaire: "Inoubliable ! Les animaux, les paysages, tout était parfait.",
          date: "2024-01-08",
          statut: "approuvé"
        }
      ];
      setAvis(defaultAvis);
      localStorage.setItem('avis', JSON.stringify(defaultAvis));
    }
  }, []);

  const sauvegarderAvis = (nouveauxAvis) => {
    setAvis(nouveauxAvis);
    localStorage.setItem('avis', JSON.stringify(nouveauxAvis));
  };

  const changerStatut = (id, nouveauStatut) => {
    const nouveauxAvis = avis.map(avis => 
      avis.id === id ? { ...avis, statut: nouveauStatut } : avis
    );
    sauvegarderAvis(nouveauxAvis);
  };

  const supprimerAvis = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet avis ?')) {
      const nouveauxAvis = avis.filter(avis => avis.id !== id);
      sauvegarderAvis(nouveauxAvis);
    }
  };

  const ouvrirModal = (avis = null) => {
    setEditingAvis(avis);
    setShowModal(true);
  };

  const fermerModal = () => {
    setEditingAvis(null);
    setShowModal(false);
  };

  const getStatutClass = (statut) => {
    switch(statut) {
      case 'approuvé': return 'bg-success';
      case 'rejeté': return 'bg-danger';
      case 'en_attente': return 'bg-warning';
      default: return 'bg-secondary';
    }
  };

  const getStatutText = (statut) => {
    switch(statut) {
      case 'approuvé': return 'Approuvé';
      case 'rejeté': return 'Rejeté';
      case 'en_attente': return 'En attente';
      default: return 'Inconnu';
    }
  };

  const renderStars = (note) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i 
        key={i} 
        className={`fas fa-star ${i < note ? 'text-warning' : 'text-gray-300'}`}
      ></i>
    ));
  };

  const statsAvis = {
    total: avis.length,
    approuvés: avis.filter(a => a.statut === 'approuvé').length,
    enAttente: avis.filter(a => a.statut === 'en_attente').length,
    rejetes: avis.filter(a => a.statut === 'rejeté').length,
    notemoyenne: avis.length > 0 ? (avis.reduce((sum, a) => sum + a.note, 0) / avis.length).toFixed(1) : 0
  };

  return (
    <div className="admin-page-content">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fs-2 fw-bold text-gray-800">Gestion des Avis</h1>
        <button 
          className="btn btn-primary"
          onClick={() => ouvrirModal()}
        >
          <i className="fas fa-plus me-2"></i>
          Nouvel Avis
        </button>
      </div>

      {/* Statistiques */}
      <div className="row mb-4">
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-primary shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col me-2">
                  <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                    Total Avis
                  </div>
                  <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                    {statsAvis.total}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fas fa-comments fa-2x text-gray-300"></i>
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
                    Approuvés
                  </div>
                  <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                    {statsAvis.approuvés}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fas fa-check-circle fa-2x text-gray-300"></i>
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
                    En Attente
                  </div>
                  <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                    {statsAvis.enAttente}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fas fa-clock fa-2x text-gray-300"></i>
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
                    Note Moyenne
                  </div>
                  <div className="fs-5 mb-0 font-weight-bold text-gray-800">
                    {renderStars(Math.round(statsAvis.notemoyenne))} {statsAvis.notemoyenne}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fas fa-star fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Table des avis */}
      <div className="card shadow mb-4">
        <div className="card-header py-3">
          <h6 className="mb-0 font-weight-bold text-primary">Liste des Avis</h6>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Voyage</th>
                  <th>Note</th>
                  <th>Commentaire</th>
                  <th>Date</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {avis.map(avis => (
                  <tr key={avis.id}>
                    <td>
                      <div>
                        <div className="font-weight-bold">{avis.nom}</div>
                        <div className="text-xs text-gray-600">{avis.email}</div>
                      </div>
                    </td>
                    <td>{avis.voyage}</td>
                    <td>
                      <div className="d-flex align-items-center">
                        {renderStars(avis.note)}
                        <span className="ms-2">({avis.note}/5)</span>
                      </div>
                    </td>
                    <td>
                      <div className="text-truncate" style={{maxWidth: '200px'}} title={avis.commentaire}>
                        {avis.commentaire}
                      </div>
                    </td>
                    <td>{new Date(avis.date).toLocaleDateString('fr-FR')}</td>
                    <td>
                      <span className={`badge ${getStatutClass(avis.statut)}`}>
                        {getStatutText(avis.statut)}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        {avis.statut === 'en_attente' && (
                          <>
                            <button 
                              className="btn btn-success btn-sm"
                              onClick={() => changerStatut(avis.id, 'approuvé')}
                              title="Approuver"
                            >
                              <i className="fas fa-check"></i>
                            </button>
                            <button 
                              className="btn btn-danger btn-sm"
                              onClick={() => changerStatut(avis.id, 'rejeté')}
                              title="Rejeter"
                            >
                              <i className="fas fa-times"></i>
                            </button>
                          </>
                        )}
                        <button 
                          className="btn btn-info btn-sm"
                          onClick={() => ouvrirModal(avis)}
                          title="Modifier"
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button 
                          className="btn btn-danger btn-sm"
                          onClick={() => supprimerAvis(avis.id)}
                          title="Supprimer"
                        >
                          <i className="fas fa-trash"></i>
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

      {/* Modal pour voir/modifier un avis */}
      {showModal && (
        <div className="modal" style={{display: 'block', backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingAvis ? 'Détails de l\'avis' : 'Nouvel avis'}
                </h5>
                <button type="button" className="btn-close" onClick={fermerModal}></button>
              </div>
              <div className="modal-body">
                {editingAvis ? (
                  <div>
                    <div className="row mb-3">
                      <div className="col-md-6">
                        <strong>Client:</strong> {editingAvis.nom}
                      </div>
                      <div className="col-md-6">
                        <strong>Email:</strong> {editingAvis.email}
                      </div>
                    </div>
                    <div className="row mb-3">
                      <div className="col-md-6">
                        <strong>Voyage:</strong> {editingAvis.voyage}
                      </div>
                      <div className="col-md-6">
                        <strong>Date:</strong> {new Date(editingAvis.date).toLocaleDateString('fr-FR')}
                      </div>
                    </div>
                    <div className="mb-3">
                      <strong>Note:</strong>
                      <div className="mt-1">
                        {renderStars(editingAvis.note)} ({editingAvis.note}/5)
                      </div>
                    </div>
                    <div className="mb-3">
                      <strong>Commentaire:</strong>
                      <div className="mt-1 p-3 bg-light rounded">
                        {editingAvis.commentaire}
                      </div>
                    </div>
                    <div className="mb-3">
                      <strong>Statut:</strong>
                      <div className="mt-2">
                        <select 
                          className="form-control"
                          value={editingAvis.statut}
                          onChange={(e) => {
                            changerStatut(editingAvis.id, e.target.value);
                            setEditingAvis({...editingAvis, statut: e.target.value});
                          }}
                        >
                          <option value="en_attente">En attente</option>
                          <option value="approuvé">Approuvé</option>
                          <option value="rejeté">Rejeté</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p>Fonctionnalité d'ajout d'avis à implémenter</p>
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={fermerModal}>
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAvis;
