import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Simulation de l'authentification
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Vérification pour admin
      if (loginData.email === 'admin@travelagency.com' && loginData.password === 'admin123') {
        // Stocker les informations de l'admin
        const adminData = {
          id: 1,
          name: 'Administrateur',
          email: loginData.email,
          role: 'admin',
          avatar: 'assets/img/team-1.jpg'
        };
        
        localStorage.setItem('user', JSON.stringify(adminData));
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('adminToken', 'admin_token_123');
        
        alert('Connexion admin réussie !');
        navigate('/admin/dashboard');
      }
      // Vérification pour client
      else if (loginData.email === 'client@travelagency.com' && loginData.password === 'client123') {
        // Stocker les informations du client
        const userData = {
          id: 2,
          name: 'Marie Dubois',
          email: loginData.email,
          role: 'client',
          avatar: 'assets/img/testimonial-1.jpg'
        };
        
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('isAuthenticated', 'true');
        
        alert('Connexion client réussie !');
        navigate('/profile');
      } else {
        setError('Email ou mot de passe incorrect');
      }
    } catch (error) {
      setError('Erreur lors de la connexion');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="container-fluid d-flex align-items-center justify-content-center min-vh-100">
        <div className="row justify-content-center w-100">
          <div className="col-lg-5 col-md-7 col-sm-9">
            <div className="auth-card bg-white rounded shadow-lg p-5">
                <div className="text-center mb-4">
                  <div className="mb-3">
                    <i className="fa fa-plane text-primary fs-1 mb-3"></i>
                  </div>
                  <h3 className="text-primary fw-bold">Tourist Travel</h3>
                  <p className="text-muted">Connectez-vous à votre compte</p>
                </div>

                {error && (
                  <div className="alert alert-danger" role="alert">
                    <i className="fa fa-exclamation-triangle me-2"></i>
                    {error}
                  </div>
                )}

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-12">
                    <div className="form-floating mb-3">
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        placeholder="name@example.com"
                        value={loginData.email}
                        onChange={handleInputChange}
                        required
                      />
                      <label htmlFor="email">
                        <i className="fa fa-envelope me-2"></i>
                        Adresse email
                      </label>
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-floating mb-3">
                      <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        placeholder="Mot de passe"
                        value={loginData.password}
                        onChange={handleInputChange}
                        required
                      />
                      <label htmlFor="password">
                        <i className="fa fa-lock me-2"></i>
                        Mot de passe
                      </label>
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-check mb-3">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="rememberMe"
                        name="rememberMe"
                        checked={loginData.rememberMe}
                        onChange={handleInputChange}
                      />
                      <label className="form-check-label" htmlFor="rememberMe">
                        Se souvenir de moi
                      </label>
                    </div>
                  </div>

                  <div className="col-12">
                    <button
                      className="btn btn-primary w-100 py-3"
                      type="submit"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <i className="fa fa-spinner fa-spin me-2"></i>
                          Connexion en cours...
                        </>
                      ) : (
                        <>
                          <i className="fa fa-sign-in-alt me-2"></i>
                          Se connecter
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>

                <hr className="my-4" />

                <div className="text-center">
                  <p className="mb-2">
                    <Link to="/forgot-password" className="text-primary">
                      Mot de passe oublié ?
                    </Link>
                  </p>
                  <p className="mb-0">
                    Pas encore de compte ? 
                    <Link to="/register" className="text-primary ms-2">
                      Créer un compte
                    </Link>
                  </p>
                </div>

                {/* Demo Credentials */}
                <div className="mt-4">
                  <div className="alert alert-info">
                    <h6><i className="fa fa-info-circle me-2"></i>Comptes de démonstration</h6>
                    <div className="row">
                      <div className="col-md-6">
                        <strong>Admin:</strong><br />
                        <small>admin@travelagency.com</small><br />
                        <small>admin123</small>
                      </div>
                      <div className="col-md-6">
                        <strong>Client:</strong><br />
                        <small>client@travelagency.com</small><br />
                        <small>client123</small>
                      </div>
                    </div>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .auth-wrapper {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
        }
        
        .auth-card {
          background: white;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        
        .auth-card .form-control {
          padding: 12px 15px;
          border-radius: 8px;
          border: 1px solid #d1d3e2;
        }
        
        .auth-card .btn-primary {
          padding: 12px;
          border-radius: 8px;
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}

export default Login;
