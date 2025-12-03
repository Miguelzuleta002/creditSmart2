import React, { useState, useEffect } from 'react';
import { creditosDisponibles } from '../data/credits';

const Apply = ({ onAddRequest }) => {
  const [formData, setFormData] = useState({
    nombreCliente: '',
    email: '',
    tipoCredito: '',
    monto: '',
    plazo: ''
  });

  const [cuotaEstimada, setCuotaEstimada] = useState(0);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  // Calcular cuota automáticamente cuando cambian monto, plazo o tipo
  useEffect(() => {
    if (formData.monto && formData.plazo && formData.tipoCredito) {
      const creditoSeleccionado = creditosDisponibles.find(c => c.nombre === formData.tipoCredito);
      if (creditoSeleccionado) {
        const principal = parseFloat(formData.monto);
        const tasaMensual = (creditoSeleccionado.tasa / 100) / 12;
        const meses = parseInt(formData.plazo);

        if (principal > 0 && meses > 0) {
          // Fórmula de cuota fija
          const cuota = principal * ( (tasaMensual * Math.pow(1 + tasaMensual, meses)) / (Math.pow(1 + tasaMensual, meses) - 1) );
          setCuotaEstimada(cuota.toFixed(2));
        }
      }
    } else {
      setCuotaEstimada(0);
    }
  }, [formData.monto, formData.plazo, formData.tipoCredito]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // Limpiar errores al escribir
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 1. Validaciones
    if (!formData.nombreCliente || !formData.email || !formData.tipoCredito) {
      setError("Por favor completa todos los campos.");
      return;
    }
    
    // Validar límites del crédito seleccionado
    const creditoInfo = creditosDisponibles.find(c => c.nombre === formData.tipoCredito);
    if (Number(formData.monto) > creditoInfo.maxMonto) {
      setError(`El monto excede el máximo permitido para este crédito ($${creditoInfo.maxMonto})`);
      return;
    }

    // 2. Agregar a memoria
    const nuevaSolicitud = {
      ...formData,
      id: Date.now(),
      fecha: new Date().toLocaleDateString(),
      cuotaProyectada: cuotaEstimada
    };

    onAddRequest(nuevaSolicitud);

    // 3. Mensaje de éxito y limpieza
    setMensaje(`¡Solicitud enviada con éxito, ${formData.nombreCliente}! Tu cuota estimada es $${cuotaEstimada}.`);
    setFormData({ nombreCliente: '', email: '', tipoCredito: '', monto: '', plazo: '' });
    setCuotaEstimada(0);
    
    // Ocultar mensaje después de 5 seg
    setTimeout(() => setMensaje(''), 5000);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1>Solicitar Crédito</h1>

      {mensaje && <div style={{ background: '#d4edda', color: '#155724', padding: '10px', borderRadius: '5px', marginBottom: '15px' }}>{mensaje}</div>}
      {error && <div style={{ background: '#f8d7da', color: '#721c24', padding: '10px', borderRadius: '5px', marginBottom: '15px' }}>{error}</div>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <input 
          type="text" name="nombreCliente" placeholder="Tu Nombre Completo"
          value={formData.nombreCliente} onChange={handleChange} required 
          style={{ padding: '10px' }}
        />
        
        <input 
          type="email" name="email" placeholder="Tu Correo Electrónico"
          value={formData.email} onChange={handleChange} required 
          style={{ padding: '10px' }}
        />

        <select name="tipoCredito" value={formData.tipoCredito} onChange={handleChange} required style={{ padding: '10px' }}>
          <option value="">-- Selecciona un Crédito --</option>
          {creditosDisponibles.map(c => <option key={c.id} value={c.nombre}>{c.nombre} (Tasa: {c.tasa}%)</option>)}
        </select>

        <div style={{ display: 'flex', gap: '10px' }}>
          <input 
            type="number" name="monto" placeholder="Monto a solicitar"
            value={formData.monto} onChange={handleChange} required 
            style={{ flex: 1, padding: '10px' }}
          />
          <input 
            type="number" name="plazo" placeholder="Plazo (meses)"
            value={formData.plazo} onChange={handleChange} required 
            style={{ flex: 1, padding: '10px' }}
          />
        </div>

        {/* Resumen en tiempo real */}
        {cuotaEstimada > 0 && (
          <div style={{ background: '#e2e3e5', padding: '15px', borderRadius: '5px' }}>
            <h4>Resumen de Simulación</h4>
            <p>Pagarás aproximadamente: <strong>${cuotaEstimada} / mes</strong></p>
          </div>
        )}

        <button type="submit" style={{ padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' }}>
          Enviar Solicitud
        </button>
      </form>
    </div>
  );
};

export default Apply;