import { useState, useEffect } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { FaArrowLeft, FaLock, FaKey } from 'react-icons/fa';
import './RecuperarSenha.css';
import emailIcon from '../assets/email.png';
import { authService } from '../services/authService';

export default function VerificarTokenSenha() {
  const navigate = useNavigate();
  const location = useLocation();
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [searchParams] = useSearchParams();
  
  // Get email and token from URL or location state
  useEffect(() => {
    const urlToken = searchParams.get('token');
    
    if (urlToken) {
      setToken(urlToken);
    }
    
    if (location.state?.email) {
      setEmail(location.state.email);
    } else if (!urlToken) {
      navigate('/recuperar-senha');
    }
  }, [location.state, navigate, searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate code: exactly 6 digits
    if (!code) {
      setError('Por favor, insira o código de verificação');
      return;
    }
    
    const codeRegex = /^\d{6}$/;
    if (!codeRegex.test(code)) {
      setError('O código deve conter exatamente 6 dígitos numéricos');
      return;
    }

    if (!newPassword) {
      setError('Por favor, insira uma nova senha');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Get token from URL or state
      const token = searchParams.get('token') || location.state?.token;
      
      if (!token) {
        throw new Error('Token não encontrado. Por favor, solicite um novo link de recuperação.');
      }
      
      // Call reset password with code, token, and new password
      await authService.resetPassword({
        code,
        token,
        newPass: newPassword
      });
      
      alert('Senha redefinida com sucesso!');
      navigate('/login');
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
          <h1 className="recuperar-title">Redefinir Senha</h1>
          <p className="recuperar-subtitle">
            Digite o código de 6 dígitos enviado para {email}
          </p>

          <form onSubmit={handleSubmit} className="recuperar-form">
            <div className="input-group-recuperar">
              <FaKey className="input-icon-recuperar" />
              <input
                type="text"
                placeholder="DIGITE O CÓDIGO DE 6 DÍGITOS"
                value={code}
                onChange={(e) => setCode(e.target.value.trim())}
                className="recuperar-input"
                required
                maxLength={6}
                inputMode="numeric"
                pattern="\d*"
                autoComplete="one-time-code"
              />
            </div>

            <div className="input-group-recuperar">
              <FaLock className="input-icon-recuperar" />
              <input
                type="password"
                placeholder="NOVA SENHA"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="recuperar-input"
                required
                minLength="6"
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
