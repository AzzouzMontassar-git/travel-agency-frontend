import React from 'react';
import { useNavigate } from 'react-router-dom';

const VoyageCard = ({ voyage, onBookNow, onReadMore }) => {
  const navigate = useNavigate();

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <small 
        key={index} 
        className={`fa fa-star ${index < rating ? 'text-primary' : 'text-muted'}`} 
      />
    ));
  };

  const handleAvisClick = () => {
    navigate('/avis', { state: { selectedVoyage: voyage } });
  };

  const handleHotelClick = () => {
    navigate('/hebergement', { state: { selectedVoyage: voyage } });
  };

  return (
    <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
      <div className="package-item">
        <div className="overflow-hidden">
          <img className="img-fluid" src={voyage.image} alt={voyage.titre} />
        </div>
        <div className="d-flex border-bottom">
          <small className="flex-fill text-center border-end py-2">
            <i className="fa fa-map-marker-alt text-primary me-2" />
            {voyage.destination}
          </small>
          <small className="flex-fill text-center border-end py-2">
            <i className="fa fa-calendar-alt text-primary me-2" />
            {voyage.duree}
          </small>
          <small className="flex-fill text-center py-2">
            <i className="fa fa-user text-primary me-2" />
            {voyage.nombrePersonnes}
          </small>
        </div>
        <div className="text-center p-4">
          <h3 className="mb-0">${voyage.prix}</h3>
          <div className="mb-3">
            {renderStars(voyage.note)}
          </div>
          <h5 className="mb-2">{voyage.titre}</h5>
          <p>
            {voyage.description.substring(0, 100)}...
          </p>
          <div className="mb-3">
            <small className="text-muted">
              <i className="fa fa-plane text-primary me-1"></i>
              Transport: {voyage.typeTransport}
            </small>
            <br />
            <small className="text-muted">
              <i className="fa fa-users text-primary me-1"></i>
              Places disponibles: {voyage.placesDisponibles}
            </small>
          </div>
          <div className="d-flex justify-content-center mb-2">
            <button
              className="btn btn-sm btn-primary px-2"
              style={{ borderRadius: "30px 0 0 0" }}
              onClick={() => onReadMore(voyage)}
            >
              Read More
            </button>
            <button
              className="btn btn-sm btn-primary px-2 border-start"
              style={{ borderRadius: "0" }}
              onClick={() => onBookNow(voyage)}
            >
              Book Now
            </button>
            <button
              className="btn btn-sm btn-outline-primary px-2"
              style={{ borderRadius: "0" }}
              onClick={handleAvisClick}
            >
              <i className="fa fa-comment me-1"></i>
              Avis
            </button>
            <button
              className="btn btn-sm btn-outline-secondary px-2"
              style={{ borderRadius: "0 30px 0 0" }}
              onClick={handleHotelClick}
            >
              <i className="fa fa-bed me-1"></i>
              Hôtel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoyageCard;