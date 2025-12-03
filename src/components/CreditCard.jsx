import React from 'react';
import { Link } from 'react-router-dom';

import '../App.css';

const CreditCard = ({ credit }) => {
  if (!credit) return null;

  const { nombre, tasa, maxMonto, plazoMax, descripcion } = credit;

  return (
    <div className="card" style={{ padding: '15px', borderRadius: '8px', boxShadow: '0 2px 6px rgba(0,0,0,0.06)', background: '#fff' }}>
      <h3 style={{ marginTop: 0 }}>{nombre}</h3>
      <p style={{ margin: '8px 0' }}>{descripcion}</p>
      <ul style={{ paddingLeft: '18px', margin: '8px 0' }}>
        <li><strong>Tasa:</strong> {tasa}%</li>
        <li><strong>Monto máximo:</strong> ${maxMonto}</li>
        <li><strong>Plazo máximo:</strong> {plazoMax} meses</li>
      </ul>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/simulador" style={{ textDecoration: 'none', color: '#007bff' }}>Ver simulador</Link>
        <Link to="/solicitar" style={{ padding: '8px 12px', background: '#007bff', color: 'white', borderRadius: '6px', textDecoration: 'none' }}>Solicitar</Link>
      </div>
    </div>
  );
}

export default CreditCard;