// src/Price.js
import React from 'react';
import product from './product';

const Price = () => {
    return <span style={{ fontSize: '1.4rem', fontWeight: '700', color: '#38a169' }}>{product.price}</span>;
};
export default Price;