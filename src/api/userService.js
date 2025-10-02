const API_GATEWAY_URL = process.env.REACT_APP_API_GATEWAY_URL;

export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_GATEWAY_URL}/AUTH-SERVICE/api/users/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userData)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Erreur lors de l\'inscription');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};
