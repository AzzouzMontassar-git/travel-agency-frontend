import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import VoyageCard from '../components/VoyageCard';
import VoyageDetails from '../components/VoyageDetails';
import voyagesData from '../data/voyages.json';

function Packages() {
  const [voyages, setVoyages] = useState([]);
  const [filteredVoyages, setFilteredVoyages] = useState([]);
  const [selectedVoyage, setSelectedVoyage] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const filterVoyages = (term, voyagesList = voyages) => {
    if (!term.trim()) {
      setFilteredVoyages(voyagesList);
    } else {
      const filtered = voyagesList.filter(voyage =>
        voyage.destination.toLowerCase().includes(term.toLowerCase()) ||
        voyage.titre.toLowerCase().includes(term.toLowerCase()) ||
        voyage.description.toLowerCase().includes(term.toLowerCase())
      );
      setFilteredVoyages(filtered);
    }
  };

  useEffect(() => {
    setVoyages(voyagesData.voyages);
    setFilteredVoyages(voyagesData.voyages);
    
    // Vérifier s'il y a un terme de recherche venant de la page Home
    if (location.state?.searchTerm) {
      setSearchTerm(location.state.searchTerm);
      const filtered = voyagesData.voyages.filter(voyage =>
        voyage.destination.toLowerCase().includes(location.state.searchTerm.toLowerCase()) ||
        voyage.titre.toLowerCase().includes(location.state.searchTerm.toLowerCase()) ||
        voyage.description.toLowerCase().includes(location.state.searchTerm.toLowerCase())
      );
      setFilteredVoyages(filtered);
    }
  }, [location.state]);

  const handleSearch = () => {
    filterVoyages(searchTerm);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSearchChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    filterVoyages(term);
  };

  const handleReadMore = (voyage) => {
    setSelectedVoyage(voyage);
    setShowDetails(true);
  };

  const handleBookNow = (voyage) => {
    // Rediriger vers la page booking avec les données du voyage
    navigate('/booking', { state: { selectedVoyage: voyage } });
  };

  const handleCloseDetails = () => {
    setShowDetails(false);
    setSelectedVoyage(null);
  };

  return (
    <div>
          <div className="container-fluid bg-primary py-5 mb-5 hero-header">
    <div className="container py-5">
      <div className="row justify-content-center py-5">
        <div className="col-lg-10 pt-lg-5 mt-lg-5 text-center">
          <h1 className="display-3 text-white animated slideInDown">
            Packages
          </h1>
          <div className="position-relative w-75 mx-auto animated slideInDown mb-4">
            <input
              className="form-control border-0 rounded-pill w-100 py-3 ps-4 pe-5"
              type="text"
              placeholder="Rechercher par destination..."
              value={searchTerm}
              onChange={handleSearchChange}
              onKeyPress={handleKeyPress}
            />
            <button
              type="button"
              className="btn btn-primary rounded-pill py-2 px-4 position-absolute top-0 end-0 me-2"
              style={{ marginTop: 7 }}
              onClick={handleSearch}
            >
              Search
            </button>
          </div>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li
                className="breadcrumb-item text-white active"
                aria-current="page"
              >
                Packages
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </div>
      {/* Package Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <h6 className="section-title bg-white text-center text-primary px-3">
              Packages
            </h6>
            <h1 className="mb-5">Awesome Packages</h1>
          </div>
          <div className="row g-4 justify-content-center">
            {filteredVoyages.map((voyage) => (
              <VoyageCard
                key={voyage.id}
                voyage={voyage}
                onReadMore={handleReadMore}
                onBookNow={handleBookNow}
              />
            ))}
          </div>
          {filteredVoyages.length === 0 && searchTerm && (
            <div className="text-center mt-4">
              <p className="text-muted">Aucun voyage trouvé pour "{searchTerm}"</p>
            </div>
          )}
        </div>
      </div>
      {/* Package End */}

      {/* Modal pour les détails du voyage */}
      {showDetails && selectedVoyage && (
        <VoyageDetails
          voyage={selectedVoyage}
          onClose={handleCloseDetails}
          onBook={handleBookNow}
        />
      )}

    {/* Booking Start */}
    <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
      <div className="container">
        <div className="booking p-5">
          <div className="row g-5 align-items-center">
            <div className="col-md-6 text-white">
              <h6 className="text-white text-uppercase">Booking</h6>
              <h1 className="text-white mb-4">Online Booking</h1>
              <p className="mb-4">
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit.
                Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit.
              </p>
              <p className="mb-4">
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit.
                Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit,
                sed stet lorem sit clita duo justo magna dolore erat amet
              </p>
              <button className="btn btn-outline-light py-3 px-5 mt-2" type="button">
                Read More
              </button>
            </div>
            <div className="col-md-6">
              <h1 className="text-white mb-4">Book A Tour</h1>
              <form>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="text"
                        className="form-control bg-transparent"
                        id="name"
                        placeholder="Your Name"
                      />
                      <label htmlFor="name">Your Name</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="email"
                        className="form-control bg-transparent"
                        id="email"
                        placeholder="Your Email"
                      />
                      <label htmlFor="email">Your Email</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div
                      className="form-floating date"
                      id="date3"
                      data-target-input="nearest"
                    >
                      <input
                        type="text"
                        className="form-control bg-transparent datetimepicker-input"
                        id="datetime"
                        placeholder="Date & Time"
                        data-target="#date3"
                        data-toggle="datetimepicker"
                      />
                      <label htmlFor="datetime">Date &amp; Time</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <select
                        className="form-select bg-transparent"
                        id="select1"
                      >
                        <option value={1}>Destination 1</option>
                        <option value={2}>Destination 2</option>
                        <option value={3}>Destination 3</option>
                      </select>
                      <label htmlFor="select1">Destination</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <textarea
                        className="form-control bg-transparent"
                        placeholder="Special Request"
                        id="message"
                        style={{ height: 100 }}
                        defaultValue={""}
                      />
                      <label htmlFor="message">Special Request</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <button
                      className="btn btn-outline-light w-100 py-3"
                      type="submit"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Booking Start */}
    {/* Process Start */}
    <div className="container-xxl py-5">
      <div className="container">
        <div className="text-center pb-4 wow fadeInUp" data-wow-delay="0.1s">
          <h6 className="section-title bg-white text-center text-primary px-3">
            Process
          </h6>
          <h1 className="mb-5">3 Easy Steps</h1>
        </div>
        <div className="row gy-5 gx-4 justify-content-center">
          <div
            className="col-lg-4 col-sm-6 text-center pt-4 wow fadeInUp"
            data-wow-delay="0.1s"
          >
            <div className="position-relative border border-primary pt-5 pb-4 px-4">
              <div
                className="d-inline-flex align-items-center justify-content-center bg-primary rounded-circle position-absolute top-0 start-50 translate-middle shadow"
                style={{ width: 100, height: 100 }}
              >
                <i className="fa fa-globe fa-3x text-white" />
              </div>
              <h5 className="mt-4">Choose A Destination</h5>
              <hr className="w-25 mx-auto bg-primary mb-1" />
              <hr className="w-50 mx-auto bg-primary mt-0" />
              <p className="mb-0">
                Découvrez nos destinations exceptionnelles à travers le monde. 
                Sélectionnez la destination de vos rêves parmi notre large gamme 
                de voyages organisés.
              </p>
            </div>
          </div>
          <div
            className="col-lg-4 col-sm-6 text-center pt-4 wow fadeInUp"
            data-wow-delay="0.3s"
          >
            <div className="position-relative border border-primary pt-5 pb-4 px-4">
              <div
                className="d-inline-flex align-items-center justify-content-center bg-primary rounded-circle position-absolute top-0 start-50 translate-middle shadow"
                style={{ width: 100, height: 100 }}
              >
                <i className="fa fa-dollar-sign fa-3x text-white" />
              </div>
              <h5 className="mt-4">Pay Online</h5>
              <hr className="w-25 mx-auto bg-primary mb-1" />
              <hr className="w-50 mx-auto bg-primary mt-0" />
              <p className="mb-0">
                Réservez et payez votre voyage en toute sécurité grâce à notre 
                système de paiement en ligne sécurisé. Profitez de nos offres 
                spéciales et confirmez votre réservation instantanément.
              </p>
            </div>
          </div>
          <div
            className="col-lg-4 col-sm-6 text-center pt-4 wow fadeInUp"
            data-wow-delay="0.5s"
          >
            <div className="position-relative border border-primary pt-5 pb-4 px-4">
              <div
                className="d-inline-flex align-items-center justify-content-center bg-primary rounded-circle position-absolute top-0 start-50 translate-middle shadow"
                style={{ width: 100, height: 100 }}
              >
                <i className="fa fa-plane fa-3x text-white" />
              </div>
              <h5 className="mt-4">Fly Today</h5>
              <hr className="w-25 mx-auto bg-primary mb-1" />
              <hr className="w-50 mx-auto bg-primary mt-0" />
              <p className="mb-0">
                Embarquez pour l'aventure de votre vie ! Une fois votre 
                réservation confirmée, préparez-vous à vivre des moments 
                inoubliables lors de votre voyage organisé.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Process Start */}
    </div>
  )
}

export default Packages