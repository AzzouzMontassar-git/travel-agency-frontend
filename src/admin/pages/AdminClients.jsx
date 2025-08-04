import React, { useState, useEffect } from 'react';

function AdminClients() {
  const [clients, setClients] = useState([]);
  const [filteredClients, setFilteredClients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClient, setSelectedClient] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Données simulées
  useEffect(() => {
    const mockClients = [
      {
        id: 1,
        nom: 'Marie Dubois',
        prenom: 'Marie',
        email: 'marie.dubois@email.com',
        phone: '+33 1 23 45 67 89',
        dateInscription: '2023-06-15',
        nombreReservations: 3,
        montantTotal: 4200,
        statut: 'actif',
        dernierVoyage: 'Paris - Rome',
        dateNaissance: '1985-03-12',
        adresse: '123 Rue de la Paix, 75001 Paris'
      },
      {
        id: 2,
        nom: 'Jean Martin',
        prenom: 'Jean',
        email: 'jean.martin@email.com',
        phone: '+33 1 23 45 67 90',
        dateInscription: '2023-08-20',
        nombreReservations: 1,
        montantTotal: 2500,
        statut: 'actif',
        dernierVoyage: 'Tokyo Adventure',
        dateNaissance: '1990-07-08',
        adresse: '456 Avenue des Champs, 69000 Lyon'
      },
      {
        id: 3,
        nom: 'Sophie Laurent',
        prenom: 'Sophie',
        email: 'sophie.laurent@email.com',
        phone: '+33 1 23 45 67 91',
        dateInscription: '2023-05-10',
        nombreReservations: 5,
        montantTotal: 8900,
        statut: 'vip',
        dernierVoyage: 'Bali Paradise',
        dateNaissance: '1988-11-22',
        adresse: '789 Boulevard du Soleil, 06000 Nice'
      },
      {
        id: 4,
        nom: 'Pierre Moreau',
        prenom: 'Pierre',
        email: 'pierre.moreau@email.com',
        phone: '+33 1 23 45 67 92',
        dateInscription: '2023-12-01',
        nombreReservations: 0,
        montantTotal: 0,
        statut: 'inactif',
        dernierVoyage: null,
        dateNaissance: '1975-04-18',
        adresse: '321 Rue de la Liberté, 33000 Bordeaux'
      }
    ];
    setClients(mockClients);
    setFilteredClients(mockClients);
  }, []);

  useEffect(() => {
    const filtered = clients.filter(client =>
      client.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.phone.includes(searchTerm)
    );
    setFilteredClients(filtered);
  }, [searchTerm, clients]);

  const getStatutBadge = (statut) => {
    switch (statut) {
      case 'vip':
        return 'bg-warning text-dark';
      case 'actif':
        return 'bg-success';
      case 'inactif':
        return 'bg-secondary';
      default:
        return 'bg-primary';
    }
  };

  const handleViewDetails = (client) => {
    setSelectedClient(client);
    setShowDetailModal(true);
  };

  const calculateAge = (dateNaissance) => {
    const today = new Date();
    const birthDate = new Date(dateNaissance);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const exportClients = () => {
    alert('Export des clients en cours...');
  };

  return (
    <div>
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800">Gestion des Clients</h1>
          <p className="mb-0 text-muted">Gérez tous vos clients et leurs informations</p>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-success" onClick={exportClients}>
            <i className="fa fa-download me-2"></i>
            Exporter
          </button>
          <button className="btn btn-primary">
            <i className="fa fa-plus me-2"></i>
            Ajouter client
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
                    Total Clients
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    {clients.length}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fa fa-users fa-2x text-gray-300"></i>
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
                    Clients Actifs
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    {clients.filter(c => c.statut === 'actif').length}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fa fa-user-check fa-2x text-gray-300"></i>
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
                    Clients VIP
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    {clients.filter(c => c.statut === 'vip').length}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fa fa-star fa-2x text-gray-300"></i>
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
                    Revenus Clients
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    €{clients.reduce((sum, c) => sum + c.montantTotal, 0).toLocaleString()}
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
                  placeholder="Rechercher par nom, email ou téléphone..."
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
                <option value="">Tous les statuts</option>
                <option value="actif">Actif</option>
                <option value="vip">VIP</option>
                <option value="inactif">Inactif</option>
              </select>
            </div>
            <div className="col-md-3">
              <select className="form-select">
                <option value="">Trier par</option>
                <option value="nom">Nom A-Z</option>
                <option value="date">Date d'inscription</option>
                <option value="reservations">Nb réservations</option>
                <option value="montant">Montant total</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Clients Table */}
      <div className="card shadow">
        <div className="card-header py-3">
          <h6 className="m-0 font-weight-bold text-primary">
            Liste des Clients ({filteredClients.length})
          </h6>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Client</th>
                  <th>Contact</th>
                  <th>Date Inscription</th>
                  <th>Réservations</th>
                  <th>Montant Total</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredClients.map((client) => (
                  <tr key={client.id}>
                    <td>#{client.id}</td>
                    <td>
                      <div>
                        <strong>{client.prenom} {client.nom}</strong>
                        <br />
                        <small className="text-muted">
                          {client.dernierVoyage ? `Dernier voyage: ${client.dernierVoyage}` : 'Aucun voyage'}
                        </small>
                      </div>
                    </td>
                    <td>
                      <div>
                        <div><i className="fa fa-envelope me-1"></i>{client.email}</div>
                        <div><i className="fa fa-phone me-1"></i>{client.phone}</div>
                      </div>
                    </td>
                    <td>{new Date(client.dateInscription).toLocaleDateString('fr-FR')}</td>
                    <td className="text-center">
                      <span className="badge bg-info">{client.nombreReservations}</span>
                    </td>
                    <td>
                      <strong className="text-success">€{client.montantTotal.toLocaleString()}</strong>
                    </td>
                    <td>
                      <span className={`badge ${getStatutBadge(client.statut)}`}>
                        {client.statut.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <div className="btn-group" role="group">
                        <button 
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => handleViewDetails(client)}
                        >
                          <i className="fa fa-eye"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-success">
                          <i className="fa fa-envelope"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-secondary">
                          <i className="fa fa-edit"></i>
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
      {showDetailModal && selectedClient && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  Profil de {selectedClient.prenom} {selectedClient.nom}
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
                    <h6>Informations Personnelles</h6>
                    <p><strong>Nom complet:</strong> {selectedClient.prenom} {selectedClient.nom}</p>
                    <p><strong>Email:</strong> {selectedClient.email}</p>
                    <p><strong>Téléphone:</strong> {selectedClient.phone}</p>
                    <p><strong>Âge:</strong> {calculateAge(selectedClient.dateNaissance)} ans</p>
                    <p><strong>Adresse:</strong> {selectedClient.adresse}</p>
                  </div>
                  <div className="col-md-6">
                    <h6>Informations Compte</h6>
                    <p><strong>Date d'inscription:</strong> {new Date(selectedClient.dateInscription).toLocaleDateString('fr-FR')}</p>
                    <p><strong>Statut:</strong> 
                      <span className={`badge ${getStatutBadge(selectedClient.statut)} ms-2`}>
                        {selectedClient.statut.toUpperCase()}
                      </span>
                    </p>
                    <p><strong>Nombre de réservations:</strong> {selectedClient.nombreReservations}</p>
                    <p><strong>Montant total dépensé:</strong> €{selectedClient.montantTotal.toLocaleString()}</p>
                    <p><strong>Dernier voyage:</strong> {selectedClient.dernierVoyage || 'Aucun'}</p>
                  </div>
                  <div className="col-12">
                    <h6>Statistiques</h6>
                    <div className="row">
                      <div className="col-4">
                        <div className="card text-center">
                          <div className="card-body">
                            <h5 className="card-title text-primary">{selectedClient.nombreReservations}</h5>
                            <p className="card-text small">Réservations</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="card text-center">
                          <div className="card-body">
                            <h5 className="card-title text-success">€{selectedClient.montantTotal}</h5>
                            <p className="card-text small">Total dépensé</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="card text-center">
                          <div className="card-body">
                            <h5 className="card-title text-info">
                              €{selectedClient.nombreReservations > 0 ? (selectedClient.montantTotal / selectedClient.nombreReservations).toFixed(0) : 0}
                            </h5>
                            <p className="card-text small">Panier moyen</p>
                          </div>
                        </div>
                      </div>
                    </div>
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
                  Modifier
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

export default AdminClients;
