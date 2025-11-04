import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './RecuperarSenha.css';
import emailIcon from '../assets/email.png';
import { authService } from '../services/authService';

function RecuperarSenha() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email) {
      setError('Por favor, insira seu email');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Usando o authService para fazer a requisição
      const response = await authService.requestPasswordReset(email);
      
      // Navegar para a tela de verificação de token com email e token
      navigate('/verificar-token', { 
        state: { 
          email: response.email,
          token: response.token 
        } 
      });

    } catch (error) {
      console.error('Erro ao enviar email de recuperação:', error);
      setError(error.message || 'Erro ao enviar email de recuperação. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => {
    navigate('/login');
  };

  return (
    <div className="recuperar-container">
      <div className="recuperar-content">
        <div className="recuperar-card">
          <h1 className="recuperar-title">Recuperar Senha</h1>
          <p className="recuperar-subtitle">
            Digite seu email e enviaremos um código de verificação
          </p>

          <form onSubmit={handleSubmit} className="recuperar-form">
            <div className="input-group-recuperar">
              <img src={emailIcon} alt="Email" className="input-icon-img-recuperar" />
              <input
                type="email"
                placeholder="EMAIL"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="recuperar-input"
                required
              />
            </div>

            {error && <div className="error-message">{error}</div>}
            
            <button 
              type="submit" 
              className="recuperar-btn"
              disabled={isLoading}
            >
              {isLoading ? 'ENVIANDO...' : 'ENVIAR CÓDIGO'}
            </button>

            <button 
              type="button" 
              className="back-to-login-btn" 
              onClick={() => navigate('/login')}
            >
              Voltar para Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default RecuperarSenha;
