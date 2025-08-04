import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminLogin() {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Simulation de l'authentification
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Vérification simple (à remplacer par une vraie authentification)
      if (credentials.email === 'admin@travelagency.com' && credentials.password === 'admin123') {
        localStorage.setItem('adminToken', 'mock-admin-token');
        navigate('/admin/dashboard');
      } else {
        setError('Email ou mot de passe incorrect');
      }
    } catch (err) {
      setError('Une erreur est survenue lors de la connexion');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-login-wrapper">
      <div className="admin-login-container">
        <div className="row justify-content-center">
          <div className="col-xl-10 col-lg-12 col-md-9">
            <div className="card o-hidden border-0 shadow-lg my-5">
              <div className="card-body p-0">
                <div className="row">
                  <div className="col-lg-6 d-none d-lg-block bg-login-image">
                    <div className="login-image-overlay">
                      <div className="text-center text-white p-5">
                        <div className="login-brand mb-4">
                          <i className="fa fa-plane fa-3x mb-3"></i>
                          <h2>Admin Panel</h2>
                          <p>Travel Agency Management</p>
                        </div>
                        <div className="login-features">
                          <div className="feature-item">
                            <i className="fa fa-chart-line"></i>
                            <span>Tableau de bord analytique</span>
                          </div>
                          <div className="feature-item">
                            <i className="fa fa-users"></i>
                            <span>Gestion des clients</span>
                          </div>
                          <div className="feature-item">
                            <i className="fa fa-calendar-check"></i>
                            <span>Suivi des réservations</span>
                          </div>
                          <div className="feature-item">
                            <i className="fa fa-globe"></i>
                            <span>Gestion des voyages</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="p-5">
                      <div className="text-center">
                        <h1 className="h4 text-gray-900 mb-4">Connexion Administrateur</h1>
                        <p className="text-muted mb-4">Accédez à votre panneau d'administration</p>
                      </div>
                      
                      {error && (
                        <div className="alert alert-danger" role="alert">
                          <i className="fa fa-exclamation-triangle me-2"></i>
                          {error}
                        </div>
                      )}

                      <form className="user" onSubmit={handleSubmit}>
                        <div className="form-group mb-3">
                          <input
                            type="email"
                            className="form-control form-control-user"
                            placeholder="Adresse email"
                            name="email"
                            value={credentials.email}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div className="form-group mb-4">
                          <input
                            type="password"
                            className="form-control form-control-user"
                            placeholder="Mot de passe"
                            name="password"
                            value={credentials.password}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div className="form-group mb-4">
                          <div className="custom-control custom-checkbox small">
                            <input
                              type="checkbox"
                              className="custom-control-input"
                              id="customCheck"
                            />
                            <label className="custom-control-label" htmlFor="customCheck">
                              Se souvenir de moi
                            </label>
                          </div>
                        </div>
                        <button
                          type="submit"
                          className="btn btn-primary btn-user btn-block"
                          disabled={isLoading}
                        >
                          {isLoading ? (
                            <>
                              <i className="fa fa-spinner fa-spin me-2"></i>
                              Connexion...
                            </>
                          ) : (
                            'Se connecter'
                          )}
                        </button>
                      </form>
                      
                      <hr />
                      
                      <div className="text-center">
                        <a className="small" href="#forgot-password">
                          Mot de passe oublié ?
                        </a>
                      </div>
                      
                      <div className="mt-4 text-center">
                        <small className="text-muted">
                          <strong>Compte de test:</strong><br />
                          Email: admin@travelagency.com<br />
                          Mot de passe: admin123
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .admin-login-wrapper {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          font-family: 'Nunito', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
        }

        .admin-login-container {
          width: 100%;
          padding: 0 15px;
        }

        .bg-login-image {
          background: linear-gradient(135deg, #13357B 0%, #1e4d72 100%);
          background-size: cover;
          background-position: center;
          position: relative;
        }

        .login-image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(19, 53, 123, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-brand h2 {
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .login-features {
          margin-top: 2rem;
        }

        .feature-item {
          display: flex;
          align-items: center;
          margin-bottom: 1rem;
          font-size: 0.9rem;
        }

        .feature-item i {
          width: 24px;
          margin-right: 12px;
          color: #FEA116;
        }

        .card {
          box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15) !important;
          border: 1px solid #e3e6f0;
        }

        .form-control-user {
          border-radius: 10rem;
          padding: 1.5rem 1rem;
          font-size: 0.8rem;
          border: 1px solid #d1d3e2;
        }

        .form-control-user:focus {
          border-color: #13357B;
          box-shadow: 0 0 0 0.2rem rgba(19, 53, 123, 0.25);
        }

        .btn-user {
          border-radius: 10rem;
          padding: 0.75rem 1rem;
          font-size: 0.8rem;
          font-weight: bold;
          letter-spacing: 0.1rem;
        }

        .btn-block {
          width: 100%;
        }

        .btn-primary {
          background-color: #13357B;
          border-color: #13357B;
        }

        .btn-primary:hover {
          background-color: #1e4d72;
          border-color: #1e4d72;
        }

        .text-gray-900 {
          color: #3a3b45 !important;
        }

        .custom-control-input:checked ~ .custom-control-label::before {
          background-color: #13357B;
          border-color: #13357B;
        }

        .small {
          color: #13357B;
          text-decoration: none;
        }

        .small:hover {
          color: #1e4d72;
          text-decoration: underline;
        }

        .alert-danger {
          background-color: #f8d7da;
          border-color: #f5c6cb;
          color: #721c24;
          border-radius: 0.5rem;
        }

        @media (max-width: 768px) {
          .admin-login-wrapper {
            padding: 1rem;
          }
          
          .p-5 {
            padding: 2rem !important;
          }
        }
      `}</style>
    </div>
  );
}

export default AdminLogin;
