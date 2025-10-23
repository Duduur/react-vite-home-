import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './RecuperarSenha.css';
import lockIcon from '../assets/Lock.png';
import { authService } from '../services/authService';

function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const tokenParam = searchParams.get('token');
    if (!tokenParam) {
      navigate('/login');
      return;
    }
    setToken(tokenParam);
  }, [searchParams, navigate]);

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

    setIsLoading(true);
    setError('');

    try {
      // Usando o authService para fazer a requisição
      await authService.resetPassword(token, password);
      
      // Se chegou aqui, a requisição foi bem-sucedida

      // Criar notificação de sucesso
      const notification = document.createElement('div');
      notification.className = 'notification success';
      notification.textContent = 'Senha redefinida com sucesso!';
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.classList.add('show');
      }, 10);
      
      setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
          notification.remove();
          navigate('/login');
        }, 300);
      }, 2000);

    } catch (error) {
      console.error('Erro ao redefinir senha:', error);
      setError(error.message || 'Erro ao redefinir senha. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="recuperar-container">
      <div className="recuperar-content">
        <div className="recuperar-card">
          <h1 className="recuperar-title">Redefinir Senha</h1>
          <p className="recuperar-subtitle">
            Digite sua nova senha
          </p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="recuperar-form">
            <div className="input-group-recuperar">
              <img src={lockIcon} alt="Senha" className="input-icon-img-recuperar" />
              <input
                type="password"
                placeholder="NOVA SENHA"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="recuperar-input"
                required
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
              />
            </div>

            <button 
              type="submit" 
              className="recuperar-btn"
              disabled={isLoading}
            >
              {isLoading ? 'PROCESSANDO...' : 'REDEFINIR SENHA'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
