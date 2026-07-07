// src/Image.js
import React from 'react';
import product from './product';

const Image = () => {
    return (
        <img 
            src={product.imageUrl} 
            alt={product.name} 
            style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '8px' }} 
        />
    );
};
export default Image;