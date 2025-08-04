import React from 'react';

const VoyageDetails = ({ voyage, onClose, onBook }) => {
  if (!voyage) return null;

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <small 
        key={index} 
        className={`fa fa-star ${index < rating ? 'text-primary' : 'text-muted'}`} 
      />
    ));
  };

  return (
    <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{voyage.titre}</h5>
            <button 
              type="button" 
              className="btn-close" 
              onClick={onClose}
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body">
            <div className="row">
              <div className="col-md-6">
                <img 
                  src={voyage.image} 
                  alt={voyage.titre} 
                  className="img-fluid rounded mb-3"
                />
              </div>
              <div className="col-md-6">
                <div className="mb-3">
                  <h3 className="text-primary">${voyage.prix}</h3>
                  <div className="mb-2">
                    {renderStars(voyage.note)}
                  </div>
                </div>
                
                <div className="row mb-3">
                  <div className="col-6">
                    <small className="text-muted">
                      <i className="fa fa-map-marker-alt text-primary me-1"></i>
                      <strong>Destination:</strong><br />
                      {voyage.destination}
                    </small>
                  </div>
                  <div className="col-6">
                    <small className="text-muted">
                      <i className="fa fa-calendar-alt text-primary me-1"></i>
                      <strong>Durée:</strong><br />
                      {voyage.duree}
                    </small>
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-6">
                    <small className="text-muted">
                      <i className="fa fa-plane text-primary me-1"></i>
                      <strong>Transport:</strong><br />
                      {voyage.typeTransport}
                    </small>
                  </div>
                  <div className="col-6">
                    <small className="text-muted">
                      <i className="fa fa-users text-primary me-1"></i>
                      <strong>Places disponibles:</strong><br />
                      {voyage.placesDisponibles}
                    </small>
                  </div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">
                    <i className="fa fa-calendar text-primary me-1"></i>
                    <strong>Dates:</strong><br />
                    Du {new Date(voyage.dateDepart).toLocaleDateString('fr-FR')} au {new Date(voyage.dateRetour).toLocaleDateString('fr-FR')}
                  </small>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-12">
                <h6 className="text-primary">Description</h6>
                <p>{voyage.description}</p>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6">
                <h6 className="text-primary">Inclus dans le prix</h6>
                <ul className="list-unstyled">
                  {voyage.inclus.map((item, index) => (
                    <li key={index}>
                      <i className="fa fa-check text-success me-2"></i>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-md-6">
                <h6 className="text-primary">Programme</h6>
                {voyage.programme.map((jour, index) => (
                  <div key={index} className="mb-2">
                    <strong>Jour {jour.jour}:</strong>
                    <p className="mb-1 small">{jour.activites}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={onClose}
            >
              Fermer
            </button>
            <button 
              type="button" 
              className="btn btn-primary"
              onClick={() => onBook(voyage)}
            >
              <i className="fa fa-calendar-check me-2"></i>
              Réserver maintenant
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoyageDetails;