const API_BASE_URL = 'http://localhost:3030/v1/sosbaby/user';

export const authService = {
  // Request password reset email
  requestPasswordReset: async (email) => {
    try {
      console.log('Requesting password reset for:', email);
      const response = await fetch(`${API_BASE_URL}/auth/password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          redirect_url: `${window.location.origin}/verificar-token`
        })
      });

      const data = await response.json();
      console.log('Reset password response:', { status: response.status, data });

      if (!response.ok) {
        throw new Error(data.message || 'Erro ao solicitar recuperação de senha');
      }

      // Ensure we return at least the email and token (if available)
      return {
        email: email.trim(),
        token: data.token || null,
        ...data
      };
    } catch (error) {
      console.error('AuthService - requestPasswordReset error:', error);
      throw error;
    }
  },

  // Reset password with code, token and new password
  resetPassword: async ({ code, token, newPass }) => {
    try {
      console.log('Sending reset password request with:', { code, token: token ? 'token-present' : 'token-missing', newPass: newPass ? 'password-set' : 'password-missing' });
      
      const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code,
          token,
          newPass
        })
      });
      
      const responseData = await response.json();
      console.log('Reset password response:', { status: response.status, data: responseData });

      if (!response.ok) {
        throw new Error(responseData.message || 'Erro ao redefinir senha');
      }

      return data;
    } catch (error) {
      console.error('AuthService - resetPassword error:', error);
      throw error;
    }
  },

  // Token management functions
  setAuthToken: (token) => {
    if (token) {
      localStorage.setItem('authToken', token);
    } else {
      localStorage.removeItem('authToken');
    }
  },

  getAuthToken: () => {
    return localStorage.getItem('authToken');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('authToken');
  },

  // Login user
  login: async (email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          senha: password
        })
      });

      const data = await response.json();
      console.log('Login response:', { status: response.status, data });

      if (!response.ok) {
        throw new Error(data.message || 'Erro ao fazer login');
      }

      // Save the token if it exists in the response
      if (data.token) {
        authService.setAuthToken(data.token);
        console.log('Token armazenado com sucesso');
      }

      return data;
    } catch (error) {
      console.error('AuthService - login error:', error);
      throw error;
    }
  },

  // Register new user
  register: async (userData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/cadastro`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome_user: userData.nome_user.trim(),
          email: userData.email.trim(),
          senha: userData.password,
          id_tipo: 1
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Erro ao cadastrar usuário');
      }

      return data;
    } catch (error) {
      console.error('AuthService - register error:', error);
      throw error;
    }
  },

  // Verify password reset token
  verifyToken: async (email, token) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/verify-token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          token: token.trim()
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Token inválido ou expirado');
      }

      return data.valid === true;
    } catch (error) {
      console.error('AuthService - verifyToken error:', error);
      throw error;
    }
  }
};

export default authService;
