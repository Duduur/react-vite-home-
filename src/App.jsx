import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import PaginaInicial from './components/PaginaInicial'
import Login from './components/Login'
import Cadastro from './components/Cadastro'
import RecuperarSenha from './components/RecuperarSenha'
import VerificarTokenSenha from './components/VerificarTokenSenha'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/recuperar-senha" element={<RecuperarSenha />} />
        <Route path="/verificar-token" element={<VerificarTokenSenha />} />
      </Routes>
    </Router>
  )
}

export default App
