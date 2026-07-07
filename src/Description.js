// src/Description.js
import React from 'react';
import product from './product';

const Description = () => {
    return <p style={{ color: '#718096', fontSize: '0.95rem', lineHeight: '1.5' }}>{product.description}</p>;
};
export default Description;