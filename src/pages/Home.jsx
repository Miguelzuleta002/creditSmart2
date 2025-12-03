import React from 'react';
import { creditosDisponibles } from '../data/credits';
import CreditCard from '../components/CreditCard';

const Home = () => {
  return (
    <div>
      <h1>Nuestros Productos Financieros</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
        {creditosDisponibles.map((credito) => (
          <CreditCard key={credito.id} credit={credito} />
        ))}
      </div>
    </div>
  );
};

export default Home;