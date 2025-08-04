import React, { useState, useEffect } from 'react';
import voyagesData from '../../data/voyages.json';

function AdminVoyages() {
  const [voyages, setVoyages] = useState([]);
  const [filteredVoyages, setFilteredVoyages] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingVoyage, setEditingVoyage] = useState(null);
  const [formData, setFormData] = useState({
    titre: '',
    destination: '',
    duree: '',
    prix: '',
    description: '',
    image: '',
    statut: 'actif'
  });

  useEffect(() => {
    setVoyages(voyagesData.voyages);
    setFilteredVoyages(voyagesData.voyages);
  }, []);

  useEffect(() => {
    const filtered = voyages.filter(voyage =>
      voyage.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      voyage.destination.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredVoyages(filtered);
  }, [searchTerm, voyages]);

  const handleEdit = (voyage) => {
    setEditingVoyage(voyage);
    setFormData(voyage);
    setShowModal(true);
  };

  const handleAdd = () => {
    setEditingVoyage(null);
    setFormData({
      titre: '',
      destination: '',
      duree: '',
      prix: '',
      description: '',
      image: '',
      statut: 'actif'
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (editingVoyage) {
      // Modifier le voyage existant
      const updatedVoyages = voyages.map(v => 
        v.id === editingVoyage.id ? { ...formData, id: editingVoyage.id } : v
      );
      setVoyages(updatedVoyages);
    } else {
      // Ajouter un nouveau voyage
      const newVoyage = {
        ...formData,
        id: Date.now() // ID temporaire
      };
      setVoyages([...voyages, newVoyage]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce voyage ?')) {
      setVoyages(voyages.filter(v => v.id !== id));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800">Gestion des Voyages</h1>
          <p className="mb-0 text-muted">Gérez tous vos packages de voyage</p>
        </div>
        <button className="btn btn-primary" onClick={handleAdd}>
          <i className="fa fa-plus me-2"></i>
          Ajouter un voyage
        </button>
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
                  placeholder="Rechercher par titre ou destination..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="btn btn-outline-secondary" type="button">
                  <i className="fa fa-search"></i>
                </button>
              </div>
            </div>
            <div className="col-md-3">
              <select className="form-select">
                <option value="">Toutes les destinations</option>
                <option value="paris">Paris</option>
                <option value="tokyo">Tokyo</option>
                <option value="bali">Bali</option>
              </select>
            </div>
            <div className="col-md-3">
              <select className="form-select">
                <option value="">Tous les statuts</option>
                <option value="actif">Actif</option>
                <option value="inactif">Inactif</option>
                <option value="brouillon">Brouillon</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Voyages Table */}
      <div className="card shadow">
        <div className="card-header py-3">
          <h6 className="m-0 font-weight-bold text-primary">
            Liste des Voyages ({filteredVoyages.length})
          </h6>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Titre</th>
                  <th>Destination</th>
                  <th>Durée</th>
                  <th>Prix</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredVoyages.map((voyage) => (
                  <tr key={voyage.id}>
                    <td>
                      <img
                        src={voyage.image}
                        alt={voyage.titre}
                        className="img-thumbnail"
                        style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                      />
                    </td>
                    <td>
                      <div>
                        <strong>{voyage.titre}</strong>
                        <br />
                        <small className="text-muted">
                          {voyage.description?.substring(0, 50)}...
                        </small>
                      </div>
                    </td>
                    <td>{voyage.destination}</td>
                    <td>{voyage.duree}</td>
                    <td>
                      <strong className="text-success">${voyage.prix}</strong>
                    </td>
                    <td>
                      <span className={`badge ${voyage.statut === 'actif' ? 'bg-success' : 'bg-secondary'}`}>
                        {voyage.statut || 'actif'}
                      </span>
                    </td>
                    <td>
                      <div className="btn-group" role="group">
                        <button 
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => handleEdit(voyage)}
                        >
                          <i className="fa fa-edit"></i>
                        </button>
                        <button 
                          className="btn btn-sm btn-outline-success"
                          title="Voir"
                        >
                          <i className="fa fa-eye"></i>
                        </button>
                        <button 
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(voyage.id)}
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

          {filteredVoyages.length === 0 && (
            <div className="text-center py-4">
              <i className="fa fa-search fa-3x text-muted mb-3"></i>
              <p className="text-muted">Aucun voyage trouvé</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal pour ajouter/modifier un voyage */}
      {showModal && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingVoyage ? 'Modifier le voyage' : 'Ajouter un voyage'}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <form>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Titre</label>
                      <input
                        type="text"
                        className="form-control"
                        name="titre"
                        value={formData.titre}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Destination</label>
                      <input
                        type="text"
                        className="form-control"
                        name="destination"
                        value={formData.destination}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Durée</label>
                      <input
                        type="text"
                        className="form-control"
                        name="duree"
                        value={formData.duree}
                        onChange={handleInputChange}
                        placeholder="ex: 7 jours"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Prix ($)</label>
                      <input
                        type="number"
                        className="form-control"
                        name="prix"
                        value={formData.prix}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="col-12 mb-3">
                      <label className="form-label">URL de l'image</label>
                      <input
                        type="url"
                        className="form-control"
                        name="image"
                        value={formData.image}
                        onChange={handleInputChange}
                        placeholder="https://..."
                      />
                    </div>
                    <div className="col-12 mb-3">
                      <label className="form-label">Description</label>
                      <textarea
                        className="form-control"
                        name="description"
                        rows="3"
                        value={formData.description}
                        onChange={handleInputChange}
                      ></textarea>
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Statut</label>
                      <select
                        className="form-select"
                        name="statut"
                        value={formData.statut}
                        onChange={handleInputChange}
                      >
                        <option value="actif">Actif</option>
                        <option value="inactif">Inactif</option>
                        <option value="brouillon">Brouillon</option>
                      </select>
                    </div>
                  </div>
                </form>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Annuler
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleSave}
                >
                  {editingVoyage ? 'Modifier' : 'Ajouter'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .text-gray-800 {
          color: #5a5c69 !important;
        }

        .font-weight-bold {
          font-weight: 700 !important;
        }

        .card {
          box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15) !important;
          border: 1px solid #e3e6f0;
        }

        .table-hover tbody tr:hover {
          background-color: rgba(0, 0, 0, 0.05);
        }

        .img-thumbnail {
          border-radius: 8px;
        }

        .modal {
          z-index: 1050;
        }
      `}</style>
    </div>
  );
}

export default AdminVoyages;
