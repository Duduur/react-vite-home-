import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/authService';
import './Login.css';
import emailIcon from '../assets/email.png';
import lockIcon from '../assets/Lock.png';
import eyeIcon from '../assets/Eye.png';
import closedEyeIcon from '../assets/Closed Eye.png';

function Login() {
  const navegar = useNavigate();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [emTransicao, setEmTransicao] = useState(false);
  const [entrando, setEntrando] = useState(true);
  const [mostrarConteudo, setMostrarConteudo] = useState(false);

  useEffect(() => {
    // Primeiro desliza o azul para a posição
    const timer1 = setTimeout(() => setEntrando(false), 50);
    // Depois mostra o conteúdo
    const timer2 = setTimeout(() => setMostrarConteudo(true), 800);
    
    // Limpa os timeouts quando o componente for desmontado
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const fazerLoginGoogle = () => {
    // Simulação de login com Google
    alert('Login com Google em desenvolvimento');
  };

  const enviarFormulario = async (e) => {
    e.preventDefault();
    
    if (!email || !senha) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    try {
      // Usando o authService para fazer login
      const resposta = await authService.login(email, senha);
      
      if (resposta.success) {
        // Garantir que o token foi salvo corretamente
        const token = authService.getAccessToken();
        if (!token) {
          throw new Error('Não foi possível obter o token de acesso');
        }
        
        // Salvar o token e dados do usuário no localStorage
        localStorage.setItem('accessToken', token);
        localStorage.setItem('usuario', JSON.stringify(resposta.usuario || resposta));
        
        // Adicionar o token aos headers das requisições futuras
        if (resposta.usuario?.token) {
          localStorage.setItem('accessToken', resposta.usuario.token);
        }
        
        console.log('Token de acesso armazenado no localStorage:', token);

        // Criar notificação de sucesso
        const notificacao = document.createElement('div');
        notificacao.className = 'notificacao sucesso';
        notificacao.textContent = 'Login realizado com sucesso!';
        document.body.appendChild(notificacao);
        
        setTimeout(() => {
          notificacao.classList.add('mostrar');
        }, 10);
        
        // Redirecionar após mostrar a notificação
        setTimeout(() => {
          notificacao.classList.remove('mostrar');
          setTimeout(() => {
            notificacao.remove();
            // Redireciona para a tela de cadastro de responsável
            navegar('/cadrespon');
          }, 300);
        }, 2000);
      }

    } catch (error) {
      console.error('Erro no login:', error);
      alert(error.message || 'Erro ao fazer login. Verifique suas credenciais.');
    }
  };

  const irParaRecuperarSenha = () => {
    navegar('/recuperar-senha');
  };

  const irParaCadastro = () => {
    setEmTransicao(true);
    // Força o reflow para garantir que a animação seja suave
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTimeout(() => {
          navegar('/cadastro');
        }, 1200);
      });
    });
  };

  return (
    <div className={`container-login ${emTransicao ? 'transicao' : ''}`}>
      <div className={`lado-esquerdo ${emTransicao ? 'deslizar-esquerda' : ''} ${entrando ? 'entrando-esquerda' : ''} ${mostrarConteudo ? 'mostrar-conteudo' : ''}`}>
        <h1 className="titulo-login">Entrar</h1>
        
        <form onSubmit={enviarFormulario} className="formulario-login">
          <div className="grupo-input">
            <img src={emailIcon} alt="Email" className="icone-input" />
            <input 
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          
          <div className="grupo-input">
            <img src={lockIcon} alt="Senha" className="icone-input" />
            <input 
              type={mostrarSenha ? "text" : "password"} 
              placeholder="Senha" 
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
            <img 
              src={mostrarSenha ? eyeIcon : closedEyeIcon} 
              alt={mostrarSenha ? "Ocultar senha" : "Mostrar senha"} 
              className="alternar-senha"
              onClick={() => setMostrarSenha(!mostrarSenha)}
            />
          </div>
          
          <div className="esqueci-senha">
            <Link to="/recuperar-senha">Esqueceu a senha?</Link>
          </div>
          
          <button type="submit" className="botao-entrar">
            Entrar
          </button>
          
          <div className="divisao">ou</div>
          
          <button type="button" className="botao-google" onClick={fazerLoginGoogle}>
            <img src="https://www.google.com/favicon.ico" alt="Google" />
            Entrar com Google
          </button>
          
          <div className="link-cadastro">
            Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
