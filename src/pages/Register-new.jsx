import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();
  const [registerData, setRegisterData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    dateNaissance: '',
    acceptTerms: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setRegisterData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Effacer l'erreur quand l'utilisateur modifie le champ
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!registerData.firstName.trim()) {
      newErrors.firstName = 'Le prénom est requis';
    }
    if (!registerData.lastName.trim()) {
      newErrors.lastName = 'Le nom est requis';
    }
    if (!registerData.email.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!/\S+@\S+\.\S+/.test(registerData.email)) {
      newErrors.email = 'Email invalide';
    }
    if (!registerData.phone.trim()) {
      newErrors.phone = 'Le téléphone est requis';
    }
    if (!registerData.password) {
      newErrors.password = 'Le mot de passe est requis';
    } else if (registerData.password.length < 6) {
      newErrors.password = 'Le mot de passe doit contenir au moins 6 caractères';
    }
    if (registerData.password !== registerData.confirmPassword) {
      newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
    }
    if (!registerData.acceptTerms) {
      newErrors.acceptTerms = 'Vous devez accepter les conditions d\'utilisation';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Simulation de l'enregistrement
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Créer l'utilisateur
      const userData = {
        id: Date.now(),
        name: `${registerData.firstName} ${registerData.lastName}`,
        email: registerData.email,
        phone: registerData.phone,
        dateNaissance: registerData.dateNaissance,
        role: 'client',
        avatar: 'assets/img/testimonial-2.jpg'
      };

      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('isAuthenticated', 'true');

      alert('Inscription réussie ! Bienvenue !');
      navigate('/profile');
    } catch (error) {
      setErrors({ general: 'Erreur lors de l\'inscription. Veuillez réessayer.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="container-fluid d-flex align-items-center justify-content-center min-vh-100 py-5">
        <div className="row justify-content-center w-100">
          <div className="col-lg-6 col-md-8 col-sm-10">
            <div className="auth-card bg-white rounded shadow-lg p-5">
              <div className="text-center mb-4">
                <div className="mb-3">
                  <i className="fa fa-user-plus text-primary fs-1 mb-3"></i>
                </div>
                <h3 className="text-primary fw-bold">Créer un compte</h3>
                <p className="text-muted">Rejoignez Tourist Travel</p>
              </div>

              {errors.general && (
                <div className="alert alert-danger" role="alert">
                  <i className="fa fa-exclamation-triangle me-2"></i>
                  {errors.general}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="text"
                        className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                        id="firstName"
                        name="firstName"
                        placeholder="Prénom"
                        value={registerData.firstName}
                        onChange={handleInputChange}
                        required
                      />
                      <label htmlFor="firstName">Prénom</label>
                      {errors.firstName && (
                        <div className="invalid-feedback">{errors.firstName}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="text"
                        className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                        id="lastName"
                        name="lastName"
                        placeholder="Nom"
                        value={registerData.lastName}
                        onChange={handleInputChange}
                        required
                      />
                      <label htmlFor="lastName">Nom</label>
                      {errors.lastName && (
                        <div className="invalid-feedback">{errors.lastName}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-floating">
                      <input
                        type="email"
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        id="email"
                        name="email"
                        placeholder="votre@email.com"
                        value={registerData.email}
                        onChange={handleInputChange}
                        required
                      />
                      <label htmlFor="email">Adresse email</label>
                      {errors.email && (
                        <div className="invalid-feedback">{errors.email}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-floating">
                      <input
                        type="tel"
                        className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                        id="phone"
                        name="phone"
                        placeholder="Téléphone"
                        value={registerData.phone}
                        onChange={handleInputChange}
                        required
                      />
                      <label htmlFor="phone">Téléphone</label>
                      {errors.phone && (
                        <div className="invalid-feedback">{errors.phone}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-floating">
                      <input
                        type="date"
                        className="form-control"
                        id="dateNaissance"
                        name="dateNaissance"
                        value={registerData.dateNaissance}
                        onChange={handleInputChange}
                      />
                      <label htmlFor="dateNaissance">Date de naissance</label>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="password"
                        className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                        id="password"
                        name="password"
                        placeholder="Mot de passe"
                        value={registerData.password}
                        onChange={handleInputChange}
                        required
                      />
                      <label htmlFor="password">Mot de passe</label>
                      {errors.password && (
                        <div className="invalid-feedback">{errors.password}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="password"
                        className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                        id="confirmPassword"
                        name="confirmPassword"
                        placeholder="Confirmer le mot de passe"
                        value={registerData.confirmPassword}
                        onChange={handleInputChange}
                        required
                      />
                      <label htmlFor="confirmPassword">Confirmer</label>
                      {errors.confirmPassword && (
                        <div className="invalid-feedback">{errors.confirmPassword}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-check">
                      <input
                        className={`form-check-input ${errors.acceptTerms ? 'is-invalid' : ''}`}
                        type="checkbox"
                        id="acceptTerms"
                        name="acceptTerms"
                        checked={registerData.acceptTerms}
                        onChange={handleInputChange}
                        required
                      />
                      <label className="form-check-label" htmlFor="acceptTerms">
                        J'accepte les <a href="#" className="text-primary">conditions d'utilisation</a> et la <a href="#" className="text-primary">politique de confidentialité</a>
                      </label>
                      {errors.acceptTerms && (
                        <div className="invalid-feedback d-block">{errors.acceptTerms}</div>
                      )}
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
                          Création en cours...
                        </>
                      ) : (
                        <>
                          <i className="fa fa-user-plus me-2"></i>
                          Créer mon compte
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>

              <hr className="my-4" />

              <div className="text-center">
                <p className="mb-0">
                  Déjà un compte ? 
                  <Link to="/login" className="text-primary ms-2">
                    Se connecter
                  </Link>
                </p>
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

export default Register;
