// src/Name.js
import React from 'react';
import product from './product';

const Name = () => {
    return <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1a202c' }}>{product.name}</h2>;
};
export default Name;