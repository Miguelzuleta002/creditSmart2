import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/home';
import Simulator from './pages/simulator';
import Apply from './pages/apply';
import './App.css';

function App() {
  // Estado global para solicitudes (en memoria)
  const [solicitudes, setSolicitudes] = useState([]);

  const agregarSolicitud = (nuevaSolicitud) => {
    setSolicitudes([...solicitudes, nuevaSolicitud]);
    console.log('Solicitudes actuales:', [...solicitudes, nuevaSolicitud]);
  };

  return (
    <Router>
      <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc', display: 'flex', gap: '20px' }}>
        <h2 style={{ margin: 0 }}>CreditSmart 💳</h2>
        <Link to="/">Inicio</Link>
        <Link to="/simulador">Simulador</Link>
        <Link to="/solicitar">Solicitar Crédito</Link>
      </nav>

      <div className="container" style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/simulador" element={<Simulator />} />
          <Route path="/solicitar" element={<Apply onAddRequest={agregarSolicitud} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
