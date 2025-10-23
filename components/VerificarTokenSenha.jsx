import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import './RecuperarSenha.css';
import emailIcon from '../assets/email.png';
import { authService } from '../services/authService';

export default function VerificarTokenSenha() {
  const navigate = useNavigate();
  const location = useLocation();
  const [token, setToken] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const [email, setEmail] = useState('');
  
  // Get email from location state or redirect back to recovery
  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    } else {
      navigate('/recuperar-senha');
    }
  }, [location.state, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!token) {
      setError('Por favor, insira o código de verificação');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Verify the token with the backend
      const isValid = await authService.verifyToken(email, token);
      
      if (isValid) {
        navigate('/redefinir-senha', { 
          state: { 
            email,
            token 
          } 
        });
      } else {
        throw new Error('Código inválido ou expirado');
      }
    } catch (error) {
      console.error('Erro ao verificar token:', error);
      setError('Código inválido ou expirado. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    try {
      setIsLoading(true);
      await authService.requestPasswordReset(email);
      alert('Código reenviado com sucesso! Verifique seu email.');
    } catch (error) {
      console.error('Erro ao reenviar código:', error);
      setError('Erro ao reenviar código. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/recuperar-senha');
  };

  return (
    <div className="recuperar-container">
      <div className="recuperar-content">
        <div className="recuperar-card">
          <h1 className="recuperar-title">Verificar Token</h1>
          <p className="recuperar-subtitle">
            Cole o token que enviamos para {email}
          </p>

          <form onSubmit={handleSubmit} className="recuperar-form">
            <div className="input-group-recuperar">
              <img src={emailIcon} alt="Código" className="input-icon-img-recuperar" />
              <input
                type="text"
                placeholder="COLE AQUI O TOKEN RECEBIDO"
                value={token}
                onChange={(e) => setToken(e.target.value.trim())}
                className="recuperar-input"
                required
                autoComplete="one-time-code"
              />
            </div>

            {error && <div className="error-message">{error}</div>}
            
            <button 
              type="submit" 
              className="recuperar-btn"
              disabled={isLoading}
            >
              {isLoading ? 'VERIFICANDO...' : 'VERIFICAR CÓDIGO'}
            </button>

            <div className="verification-actions">
              <button 
                type="button" 
                className="text-button"
                onClick={handleBack}
              >
                Voltar
              </button>
              <button 
                type="button" 
                className="text-button"
                onClick={handleResendCode}
                disabled={isLoading}
              >
                {isLoading ? 'ENVIANDO...' : 'Reenviar código'}
              </button>
            </div>
          </form>
          
          <div className="back-to-recovery" onClick={handleBack}>
            <FaArrowLeft className="back-arrow" />
            <span>Voltar para recuperar senha</span>
          </div>
        </div>
      </div>
    </div>
  );
}
