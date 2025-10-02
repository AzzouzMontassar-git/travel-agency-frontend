const API_GATEWAY_URL = process.env.REACT_APP_API_GATEWAY_URL;

export const login = async (email, password) => {
  try {
    const response = await fetch(`${API_GATEWAY_URL}/AUTH-SERVICE/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, motDePasse: password }) // motDePasse = DTO côté Spring Boot
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Email ou mot de passe incorrect');
    }

    const data = await response.json(); // { token: "jwt_here" }
    return data;
  } catch (error) {
    throw error;
  }
};
