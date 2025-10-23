import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './RecuperarSenha.css';
import lockIcon from '../assets/Lock.png';
import { authService } from '../services/authService';

export default function NovaSenha() {
  const navigate = useNavigate();
  const location = useLocation();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Get email and token from location state or redirect back to recovery
  const { email, token } = location.state || {};
  
  useEffect(() => {
    if (!email || !token) {
      navigate('/recuperar-senha');
    }
  }, [email, token, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!password || !confirmPassword) {
      setError('Por favor, preencha todos os campos');
      return;
    }

    if (password !== confirmPassword) {
      setError('As senhas não coincidem');
      return;
    }

    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      await authService.resetPassword(token, password);
      
      setSuccess(true);
      
      // Redirect to login after 3 seconds
      setTimeout(() => {
        navigate('/login', { 
          state: { 
            message: 'Senha alterada com sucesso! Faça login com sua nova senha.' 
          } 
        });
      }, 3000);
      
    } catch (error) {
      console.error('Erro ao redefinir senha:', error);
      setError(error.message || 'Erro ao redefinir senha. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="recuperar-container">
        <div className="recuperar-content">
          <div className="recuperar-card">
            <div className="success-message">
              <h1 className="recuperar-title">Senha alterada!</h1>
              <p className="recuperar-subtitle">
                Sua senha foi redefinida com sucesso. Você será redirecionado para a página de login.
              </p>
              <div className="success-icon">✓</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="recuperar-container">
      <div className="recuperar-content">
        <div className="recuperar-card">
          <h1 className="recuperar-title">Nova Senha</h1>
          <p className="recuperar-subtitle">
            Crie uma nova senha para sua conta
          </p>

          <form onSubmit={handleSubmit} className="recuperar-form">
            <div className="input-group-recuperar">
              <img src={lockIcon} alt="Nova Senha" className="input-icon-img-recuperar" />
              <input
                type="password"
                placeholder="NOVA SENHA"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="recuperar-input"
                required
                minLength={6}
              />
            </div>

            <div className="input-group-recuperar">
              <img src={lockIcon} alt="Confirmar Senha" className="input-icon-img-recuperar" />
              <input
                type="password"
                placeholder="CONFIRMAR NOVA SENHA"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="recuperar-input"
                required
                minLength={6}
              />
            </div>

            {error && <div className="error-message">{error}</div>}
            
            <button 
              type="submit" 
              className="recuperar-btn"
              disabled={isLoading}
            >
              {isLoading ? 'SALVANDO...' : 'SALVAR NOVA SENHA'}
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
