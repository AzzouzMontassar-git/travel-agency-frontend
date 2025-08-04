import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Email, 2: Code verification, 3: New password
  const [formData, setFormData] = useState({
    email: '',
    verificationCode: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const generateVerificationCode = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (!validateEmail(formData.email)) {
        setError('Veuillez entrer une adresse email valide');
        return;
      }

      // Vérifier si l'email existe dans notre système
      const validEmails = ['admin@travelagency.com', 'client@travelagency.com'];
      const emailExists = validEmails.includes(formData.email);

      if (!emailExists) {
        setError('Cet email n\'est pas enregistré dans notre système');
        return;
      }

      // Simulation de l'envoi d'email
      await new Promise(resolve => setTimeout(resolve, 2000));

      const code = generateVerificationCode();
      setGeneratedCode(code);
      setSuccess(`Un code de vérification a été envoyé à ${formData.email}. Code de test: ${code}`);
      setStep(2);
    } catch (error) {
      setError('Erreur lors de l\'envoi du code. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCodeSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (formData.verificationCode !== generatedCode) {
        setError('Code de vérification incorrect');
        return;
      }

      await new Promise(resolve => setTimeout(resolve, 1000));
      setSuccess('Code vérifié avec succès');
      setStep(3);
    } catch (error) {
      setError('Erreur lors de la vérification du code');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (formData.newPassword.length < 6) {
        setError('Le mot de passe doit contenir au moins 6 caractères');
        return;
      }

      if (formData.newPassword !== formData.confirmPassword) {
        setError('Les mots de passe ne correspondent pas');
        return;
      }

      // Simulation de la mise à jour du mot de passe
      await new Promise(resolve => setTimeout(resolve, 2000));

      alert('Mot de passe réinitialisé avec succès !');
      navigate('/login');
    } catch (error) {
      setError('Erreur lors de la réinitialisation du mot de passe');
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <form onSubmit={handleEmailSubmit}>
            <div className="mb-4">
              <h4 className="text-primary mb-3">Mot de passe oublié ?</h4>
              <p className="text-muted">
                Entrez votre adresse email et nous vous enverrons un code de vérification.
              </p>
            </div>

            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control"
                id="email"
                name="email"
                placeholder="votre@email.com"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <label htmlFor="email">Adresse email</label>
            </div>

            <button
              className="btn btn-primary w-100 py-3"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <i className="fa fa-spinner fa-spin me-2"></i>
                  Envoi en cours...
                </>
              ) : (
                <>
                  <i className="fa fa-paper-plane me-2"></i>
                  Envoyer le code
                </>
              )}
            </button>
          </form>
        );

      case 2:
        return (
          <form onSubmit={handleCodeSubmit}>
            <div className="mb-4">
              <h4 className="text-primary mb-3">Vérification</h4>
              <p className="text-muted">
                Entrez le code de vérification envoyé à votre email.
              </p>
            </div>

            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control text-center"
                id="verificationCode"
                name="verificationCode"
                placeholder="123456"
                value={formData.verificationCode}
                onChange={handleInputChange}
                maxLength="6"
                required
              />
              <label htmlFor="verificationCode">Code de vérification</label>
            </div>

            <button
              className="btn btn-primary w-100 py-3"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <i className="fa fa-spinner fa-spin me-2"></i>
                  Vérification...
                </>
              ) : (
                <>
                  <i className="fa fa-check me-2"></i>
                  Vérifier le code
                </>
              )}
            </button>

            <div className="text-center mt-3">
              <button
                type="button"
                className="btn btn-link text-primary"
                onClick={() => setStep(1)}
              >
                Renvoyer le code
              </button>
            </div>
          </form>
        );

      case 3:
        return (
          <form onSubmit={handlePasswordSubmit}>
            <div className="mb-4">
              <h4 className="text-primary mb-3">Nouveau mot de passe</h4>
              <p className="text-muted">
                Choisissez un nouveau mot de passe sécurisé.
              </p>
            </div>

            <div className="form-floating mb-3">
              <input
                type="password"
                className="form-control"
                id="newPassword"
                name="newPassword"
                placeholder="Nouveau mot de passe"
                value={formData.newPassword}
                onChange={handleInputChange}
                required
              />
              <label htmlFor="newPassword">Nouveau mot de passe</label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="password"
                className="form-control"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirmer le mot de passe"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required
              />
              <label htmlFor="confirmPassword">Confirmer le mot de passe</label>
            </div>

            <button
              className="btn btn-primary w-100 py-3"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <i className="fa fa-spinner fa-spin me-2"></i>
                  Mise à jour...
                </>
              ) : (
                <>
                  <i className="fa fa-save me-2"></i>
                  Réinitialiser le mot de passe
                </>
              )}
            </button>
          </form>
        );

      default:
        return null;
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
                  <i className="fa fa-key text-primary fs-1 mb-3"></i>
                </div>
                <h3 className="text-primary fw-bold">Tourist Travel</h3>
                
                {/* Progress indicator */}
                <div className="progress mt-3" style={{height: '4px'}}>
                  <div 
                    className="progress-bar bg-primary" 
                    style={{width: `${(step / 3) * 100}%`}}
                  ></div>
                </div>
                <small className="text-muted">Étape {step} sur 3</small>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  <i className="fa fa-exclamation-triangle me-2"></i>
                  {error}
                </div>
              )}

              {success && (
                <div className="alert alert-success" role="alert">
                  <i className="fa fa-check-circle me-2"></i>
                  {success}
                </div>
              )}

              {renderStepContent()}

              <hr className="my-4" />

              <div className="text-center">
                <p className="mb-0">
                  Retour à la 
                  <Link to="/login" className="text-primary ms-2">
                    connexion
                  </Link>
                </p>
              </div>

              {/* Demo info */}
              <div className="mt-4">
                <div className="alert alert-info">
                  <h6><i className="fa fa-info-circle me-2"></i>Emails de test</h6>
                  <small>admin@travelagency.com</small><br />
                  <small>client@travelagency.com</small>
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

export default ForgotPassword;
