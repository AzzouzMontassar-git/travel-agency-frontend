import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import avisData from '../data/avis.json';
import voyagesData from '../data/voyages.json';

function Avis() {
  const location = useLocation();
  const [selectedVoyage, setSelectedVoyage] = useState(null);
  const [avis, setAvis] = useState([]);
  const [newAvis, setNewAvis] = useState({
    note: 5,
    commentaire: '',
    nomUtilisateur: '',
    emailUtilisateur: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Récupérer le voyage sélectionné depuis la navigation
    if (location.state && location.state.selectedVoyage) {
      setSelectedVoyage(location.state.selectedVoyage);
      // Filtrer les avis pour ce voyage
      const voyageAvis = avisData.avis.filter(
        avis => avis.voyageId === location.state.selectedVoyage.id
      );
      setAvis(voyageAvis);
    } else {
      // Si aucun voyage sélectionné, afficher tous les avis
      setAvis(avisData.avis);
    }
  }, [location]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAvis(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Créer un nouvel avis
      const nouvelAvis = {
        id: Date.now(), // Simple ID generation
        ...newAvis,
        dateAvis: new Date().toISOString().split('T')[0],
        voyageId: selectedVoyage ? selectedVoyage.id : null,
        utilisateurId: Date.now() // Simple user ID generation
      };

      // Simuler l'ajout à la base de données
      console.log('Nouvel avis:', nouvelAvis);
      
      // Mettre à jour la liste locale des avis
      setAvis(prev => [nouvelAvis, ...prev]);

      // Réinitialiser le formulaire
      setNewAvis({
        note: 5,
        commentaire: '',
        nomUtilisateur: '',
        emailUtilisateur: ''
      });

      alert('Votre avis a été ajouté avec succès !');
    } catch (error) {
      console.error('Erreur lors de l\'ajout de l\'avis:', error);
      alert('Erreur lors de l\'ajout de l\'avis');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <i 
        key={index} 
        className={`fa fa-star ${index < rating ? 'text-warning' : 'text-muted'}`} 
      />
    ));
  };

  const getVoyageById = (voyageId) => {
    return voyagesData.voyages.find(voyage => voyage.id === voyageId);
  };

  return (
    <div>
      {/* Hero Header */}
      <div className="container-fluid bg-primary py-5 mb-5 hero-header">
        <div className="container py-5">
          <div className="row justify-content-center py-5">
            <div className="col-lg-10 pt-lg-5 mt-lg-5 text-center">
              <h1 className="display-3 text-white animated slideInDown">
                {selectedVoyage ? `Avis pour ${selectedVoyage.titre}` : 'Tous les Avis'}
              </h1>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center">
                  <li className="breadcrumb-item">
                    <a href="/">Home</a>
                  </li>
                  <li className="breadcrumb-item">
                    <a href="/packages">Packages</a>
                  </li>
                  <li className="breadcrumb-item text-white active" aria-current="page">
                    Avis
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Voyage Info (si un voyage est sélectionné) */}
      {selectedVoyage && (
        <div className="container-xxl py-5">
          <div className="container">
            <div className="row">
              <div className="col-lg-6">
                <img 
                  src={selectedVoyage.image} 
                  alt={selectedVoyage.titre}
                  className="img-fluid rounded"
                />
              </div>
              <div className="col-lg-6">
                <h2 className="mb-3">{selectedVoyage.titre}</h2>
                <p className="mb-3">{selectedVoyage.description}</p>
                <div className="d-flex mb-3">
                  <small className="border-end me-3 pe-3">
                    <i className="fa fa-map-marker-alt text-primary me-2"></i>
                    {selectedVoyage.destination}
                  </small>
                  <small className="border-end me-3 pe-3">
                    <i className="fa fa-calendar-alt text-primary me-2"></i>
                    {selectedVoyage.duree}
                  </small>
                  <small>
                    <i className="fa fa-user text-primary me-2"></i>
                    {selectedVoyage.nombrePersonnes}
                  </small>
                </div>
                <h4 className="text-primary">${selectedVoyage.prix}</h4>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Formulaire d'ajout d'avis */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <h6 className="section-title bg-white text-center text-primary px-3">
              Votre Avis
            </h6>
            <h1 className="mb-5">Partagez votre expérience</h1>
          </div>
          
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <form onSubmit={handleSubmit} className="bg-light p-5 rounded">
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="text"
                        className="form-control"
                        id="nomUtilisateur"
                        name="nomUtilisateur"
                        placeholder="Votre nom"
                        value={newAvis.nomUtilisateur}
                        onChange={handleInputChange}
                        required
                      />
                      <label htmlFor="nomUtilisateur">Votre nom</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="email"
                        className="form-control"
                        id="emailUtilisateur"
                        name="emailUtilisateur"
                        placeholder="Votre email"
                        value={newAvis.emailUtilisateur}
                        onChange={handleInputChange}
                        required
                      />
                      <label htmlFor="emailUtilisateur">Votre email</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <select
                        className="form-select"
                        id="note"
                        name="note"
                        value={newAvis.note}
                        onChange={handleInputChange}
                      >
                        <option value={5}>5 étoiles - Excellent</option>
                        <option value={4}>4 étoiles - Très bien</option>
                        <option value={3}>3 étoiles - Bien</option>
                        <option value={2}>2 étoiles - Moyen</option>
                        <option value={1}>1 étoile - Décevant</option>
                      </select>
                      <label htmlFor="note">Note</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <textarea
                        className="form-control"
                        placeholder="Votre commentaire"
                        id="commentaire"
                        name="commentaire"
                        style={{ height: '150px' }}
                        value={newAvis.commentaire}
                        onChange={handleInputChange}
                        required
                      />
                      <label htmlFor="commentaire">Votre commentaire</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <button
                      className="btn btn-primary w-100 py-3"
                      type="submit"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Envoi en cours...' : 'Publier mon avis'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Liste des avis */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <h6 className="section-title bg-white text-center text-primary px-3">
              Avis Clients
            </h6>
            <h1 className="mb-5">Ce que disent nos clients</h1>
          </div>
          
          <div className="row">
            {avis.length > 0 ? (
              avis.map((avisItem) => {
                const voyage = getVoyageById(avisItem.voyageId);
                return (
                  <div key={avisItem.id} className="col-lg-6 mb-4">
                    <div className="bg-light p-4 rounded">
                      <div className="d-flex align-items-center mb-3">
                        <div className="flex-grow-1">
                          <h5 className="mb-1">{avisItem.nomUtilisateur}</h5>
                          <div className="mb-1">
                            {renderStars(avisItem.note)}
                          </div>
                          <small className="text-muted">
                            {new Date(avisItem.dateAvis).toLocaleDateString('fr-FR')}
                          </small>
                        </div>
                      </div>
                      
                      {voyage && !selectedVoyage && (
                        <div className="mb-2">
                          <small className="text-primary">
                            <i className="fa fa-map-marker-alt me-1"></i>
                            Voyage: {voyage.titre} - {voyage.destination}
                          </small>
                        </div>
                      )}
                      
                      <p className="mb-0">{avisItem.commentaire}</p>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-12 text-center">
                <p className="text-muted">Aucun avis disponible pour ce voyage.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Avis;
