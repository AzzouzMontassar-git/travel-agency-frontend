import React, { useState, useEffect } from 'react';

function AdminHebergements() {
  const [hebergements, setHebergements] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingHebergement, setEditingHebergement] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Données simulées pour les hébergements
  useEffect(() => {
    const mockHebergements = [
      {
        id: 1,
        nom: 'Hotel Paradise Beach',
        type: 'Hôtel',
        ville: 'Bali',
        pays: 'Indonésie',
        etoiles: 5,
        prixParNuit: 150,
        capacite: 200,
        statut: 'actif',
        image: '/assets/img/destination-1.jpg',
        description: 'Hôtel de luxe face à la plage avec spa et piscine'
      },
      {
        id: 2,
        nom: 'Villa Sunrise',
        type: 'Villa',
        ville: 'Santorini',
        pays: 'Grèce',
        etoiles: 4,
        prixParNuit: 220,
        capacite: 8,
        statut: 'actif',
        image: '/assets/img/destination-2.jpg',
        description: 'Villa privée avec vue sur mer et piscine privée'
      },
      {
        id: 3,
        nom: 'Auberge Mountain View',
        type: 'Auberge',
        ville: 'Chamonix',
        pays: 'France',
        etoiles: 3,
        prixParNuit: 80,
        capacite: 50,
        statut: 'inactif',
        image: '/assets/img/destination-3.jpg',
        description: 'Auberge chaleureuse en montagne, idéale pour les randonneurs'
      },
      {
        id: 4,
        nom: 'Resort Tropical',
        type: 'Resort',
        ville: 'Phuket',
        pays: 'Thaïlande',
        etoiles: 5,
        prixParNuit: 180,
        capacite: 300,
        statut: 'actif',
        image: '/assets/img/destination-4.jpg',
        description: 'Resort tout inclus avec plage privée et activités nautiques'
      }
    ];
    setHebergements(mockHebergements);
  }, []);

  const filteredHebergements = hebergements.filter(hebergement =>
    hebergement.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hebergement.ville.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hebergement.pays.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingHebergement(null);
    setShowModal(true);
  };

  const handleEdit = (hebergement) => {
    setEditingHebergement(hebergement);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet hébergement ?')) {
      setHebergements(hebergements.filter(h => h.id !== id));
    }
  };

  const handleSave = (hebergementData) => {
    if (editingHebergement) {
      // Modification
      setHebergements(hebergements.map(h => 
        h.id === editingHebergement.id ? { ...hebergementData, id: editingHebergement.id } : h
      ));
    } else {
      // Ajout
      const newHebergement = {
        ...hebergementData,
        id: Math.max(...hebergements.map(h => h.id)) + 1
      };
      setHebergements([...hebergements, newHebergement]);
    }
    setShowModal(false);
  };

  const getStatutBadge = (statut) => {
    return statut === 'actif' ? 'bg-success' : 'bg-danger';
  };

  const getEtoiles = (nombre) => {
    return '★'.repeat(nombre) + '☆'.repeat(5 - nombre);
  };

  return (
    <div>
      {/* En-tête de page */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800">Gestion des Hébergements</h1>
          <p className="mb-0 text-muted">Gérez les hôtels, villas et autres hébergements</p>
        </div>
        <button className="btn btn-primary" onClick={handleAdd}>
          <i className="fa fa-plus me-2"></i>
          Ajouter un hébergement
        </button>
      </div>

      {/* Statistiques rapides */}
      <div className="row mb-4">
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-primary shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                    Total Hébergements
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    {hebergements.length}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fa fa-hotel fa-2x text-gray-300"></i>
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
                    Hébergements Actifs
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    {hebergements.filter(h => h.statut === 'actif').length}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fa fa-check-circle fa-2x text-gray-300"></i>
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
                    Capacité Totale
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    {hebergements.reduce((total, h) => total + h.capacite, 0)}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fa fa-bed fa-2x text-gray-300"></i>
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
                    Prix Moyen/Nuit
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    €{Math.round(hebergements.reduce((total, h) => total + h.prixParNuit, 0) / hebergements.length)}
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

      {/* Barre de recherche et filtres */}
      <div className="card shadow mb-4">
        <div className="card-header py-3">
          <h6 className="m-0 font-weight-bold text-primary">Recherche et Filtres</h6>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-6">
              <div className="input-group">
                <span className="input-group-text">
                  <i className="fa fa-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Rechercher par nom, ville ou pays..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Liste des hébergements */}
      <div className="card shadow">
        <div className="card-header py-3">
          <h6 className="m-0 font-weight-bold text-primary">Liste des Hébergements</h6>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Nom</th>
                  <th>Type</th>
                  <th>Localisation</th>
                  <th>Étoiles</th>
                  <th>Prix/Nuit</th>
                  <th>Capacité</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredHebergements.map((hebergement) => (
                  <tr key={hebergement.id}>
                    <td>
                      <img 
                        src={hebergement.image} 
                        alt={hebergement.nom}
                        className="rounded"
                        style={{width: '60px', height: '40px', objectFit: 'cover'}}
                      />
                    </td>
                    <td>
                      <strong>{hebergement.nom}</strong>
                      <br />
                      <small className="text-muted">{hebergement.description.substring(0, 50)}...</small>
                    </td>
                    <td>
                      <span className="badge bg-info">{hebergement.type}</span>
                    </td>
                    <td>
                      {hebergement.ville}, {hebergement.pays}
                    </td>
                    <td>
                      <span className="text-warning">
                        {getEtoiles(hebergement.etoiles)}
                      </span>
                    </td>
                    <td>
                      <strong>€{hebergement.prixParNuit}</strong>
                    </td>
                    <td>
                      {hebergement.capacite} pers.
                    </td>
                    <td>
                      <span className={`badge ${getStatutBadge(hebergement.statut)}`}>
                        {hebergement.statut}
                      </span>
                    </td>
                    <td>
                      <div className="btn-group" role="group">
                        <button 
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => handleEdit(hebergement)}
                          title="Modifier"
                        >
                          <i className="fa fa-edit"></i>
                        </button>
                        <button 
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(hebergement.id)}
                          title="Supprimer"
                        >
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

      {/* Modal pour ajouter/modifier un hébergement */}
      {showModal && (
        <HebergementModal
          hebergement={editingHebergement}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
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

        .table-hover tbody tr:hover {
          background-color: rgba(0, 0, 0, 0.05);
        }

        .card {
          box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15) !important;
          border: 1px solid #e3e6f0;
        }
      `}</style>
    </div>
  );
}

// Composant Modal pour ajouter/modifier un hébergement
function HebergementModal({ hebergement, onSave, onClose }) {
  const [formData, setFormData] = useState({
    nom: '',
    type: 'Hôtel',
    ville: '',
    pays: '',
    etoiles: 3,
    prixParNuit: 0,
    capacite: 0,
    statut: 'actif',
    image: '',
    description: ''
  });

  useEffect(() => {
    if (hebergement) {
      setFormData(hebergement);
    }
  }, [hebergement]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) || 0 : value
    }));
  };

  return (
    <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              {hebergement ? 'Modifier l\'hébergement' : 'Ajouter un hébergement'}
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Nom de l'hébergement</label>
                    <input
                      type="text"
                      className="form-control"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Type</label>
                    <select
                      className="form-control"
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                    >
                      <option value="Hôtel">Hôtel</option>
                      <option value="Villa">Villa</option>
                      <option value="Auberge">Auberge</option>
                      <option value="Resort">Resort</option>
                      <option value="Appartement">Appartement</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Ville</label>
                    <input
                      type="text"
                      className="form-control"
                      name="ville"
                      value={formData.ville}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Pays</label>
                    <input
                      type="text"
                      className="form-control"
                      name="pays"
                      value={formData.pays}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-4">
                  <div className="mb-3">
                    <label className="form-label">Étoiles</label>
                    <select
                      className="form-control"
                      name="etoiles"
                      value={formData.etoiles}
                      onChange={handleChange}
                    >
                      <option value={1}>1 étoile</option>
                      <option value={2}>2 étoiles</option>
                      <option value={3}>3 étoiles</option>
                      <option value={4}>4 étoiles</option>
                      <option value={5}>5 étoiles</option>
                    </select>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="mb-3">
                    <label className="form-label">Prix par nuit (€)</label>
                    <input
                      type="number"
                      className="form-control"
                      name="prixParNuit"
                      value={formData.prixParNuit}
                      onChange={handleChange}
                      min="0"
                      required
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="mb-3">
                    <label className="form-label">Capacité (personnes)</label>
                    <input
                      type="number"
                      className="form-control"
                      name="capacite"
                      value={formData.capacite}
                      onChange={handleChange}
                      min="1"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Statut</label>
                    <select
                      className="form-control"
                      name="statut"
                      value={formData.statut}
                      onChange={handleChange}
                    >
                      <option value="actif">Actif</option>
                      <option value="inactif">Inactif</option>
                    </select>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">URL de l'image</label>
                    <input
                      type="text"
                      className="form-control"
                      name="image"
                      value={formData.image}
                      onChange={handleChange}
                      placeholder="/assets/img/..."
                    />
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  required
                ></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Annuler
              </button>
              <button type="submit" className="btn btn-primary">
                {hebergement ? 'Modifier' : 'Ajouter'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminHebergements;
