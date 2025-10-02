import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../api/authService';

function Login() {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ email: '', password: '', rememberMe: false });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const jwtResponse = await login(loginData.email, loginData.password);

      localStorage.setItem('jwtToken', jwtResponse.token);
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('user', JSON.stringify({ email: loginData.email }));

      alert('Connexion réussie !');
      navigate('/profile'); // ou '/admin/dashboard' selon rôle
    } catch (err) {
      setError(err.message || 'Email ou mot de passe incorrect');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="container d-flex align-items-center justify-content-center min-vh-100">
        <div className="auth-card bg-white rounded shadow-lg p-5">
          <div className="text-center mb-4">
            <i className="fa fa-plane text-primary fs-1 mb-3"></i>
            <h3 className="text-primary fw-bold">Tourist Travel</h3>
            <p className="text-muted">Connectez-vous à votre compte</p>
          </div>

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3 form-floating">
              <input type="email" className="form-control" id="email" name="email"
                     placeholder="name@example.com" value={loginData.email}
                     onChange={handleInputChange} required />
              <label htmlFor="email">Adresse email</label>
            </div>

            <div className="mb-3 form-floating">
              <input type="password" className="form-control" id="password" name="password"
                     placeholder="Mot de passe" value={loginData.password}
                     onChange={handleInputChange} required />
              <label htmlFor="password">Mot de passe</label>
            </div>

            <div className="mb-3 form-check">
              <input type="checkbox" className="form-check-input" id="rememberMe" name="rememberMe"
                     checked={loginData.rememberMe} onChange={handleInputChange} />
              <label className="form-check-label" htmlFor="rememberMe">Se souvenir de moi</label>
            </div>

            <button className="btn btn-primary w-100 py-2" type="submit" disabled={isLoading}>
              {isLoading ? 'Connexion en cours...' : 'Se connecter'}
            </button>
          </form>

          <hr />
          <p className="text-center mb-0">
            Pas encore de compte ? <Link to="/register">Créer un compte</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
