import React, { useState, useMemo } from 'react';
import { creditosDisponibles } from '../data/credits';
import CreditCard from '../components/CreditCard';

const Simulator = () => {
  const [busqueda, setBusqueda] = useState('');
  const [montoFiltro, setMontoFiltro] = useState(0);
  const [ordenarPorTasa, setOrdenarPorTasa] = useState(false);

  // Lógica de filtrado y ordenamiento
  const creditosFiltrados = useMemo(() => {
    let resultados = creditosDisponibles.filter(c => 
      c.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
      c.maxMonto >= montoFiltro
    );

    if (ordenarPorTasa) {
      resultados.sort((a, b) => a.tasa - b.tasa);
    }

    return resultados;
  }, [busqueda, montoFiltro, ordenarPorTasa]);

  return (
    <div>
      <h1>Simulador y Búsqueda</h1>
      
      {/* Controles de Filtro */}
      <div className="filters" style={{ marginBottom: '20px', padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
        <input 
          type="text" 
          placeholder="Buscar por nombre..." 
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          style={{ padding: '8px', marginRight: '10px' }}
        />

        <select onChange={(e) => setMontoFiltro(Number(e.target.value))} style={{ padding: '8px', marginRight: '10px' }}>
          <option value="0">Cualquier Monto</option>
          <option value="1000">Mayor a $1,000</option>
          <option value="5000">Mayor a $5,000</option>
          <option value="20000">Mayor a $20,000</option>
        </select>

        <label>
          <input 
            type="checkbox" 
            checked={ordenarPorTasa}
            onChange={(e) => setOrdenarPorTasa(e.target.checked)} 
          /> 
          Ordenar por menor tasa
        </label>
      </div>

      {/* Renderizado de Resultados */}
      {creditosFiltrados.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
          {creditosFiltrados.map(credito => (
            <CreditCard key={credito.id} credit={credito} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', color: '#666', marginTop: '20px' }}>
          <h3>⚠️ No hay créditos disponibles con estos criterios.</h3>
        </div>
      )}
    </div>
  );
};

export default Simulator;