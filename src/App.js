// src/App.js
import React from 'react';
import { Card, Container, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import des styles Bootstrap

// Importation de nos sous-composants
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';

// Variable pour le prénom (Changez la valeur ou mettez une chaîne vide "" pour tester)
const firstName = "Mohamed";

function App() {
    return (
        <Container className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '100vh', backgroundColor: '#f7fafc' }}>
            
            {/* Carte de Produit principale */}
            <Card style={{ width: '20rem', borderRadius: '15px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }} className="p-3 mb-4 bg-white">
                <Image />
                <Card.Body className="d-flex flex-column px-1 pt-3 pb-1">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                        <Name />
                    </div>
                    <Description />
                    <div className="d-flex justify-content-between align-items-center mt-auto pt-3">
                        <Price />
                        <Button style={{ backgroundColor: '#2b6cb0', border: 'none', padding: '8px 16px', borderRadius: '8px' }}>
                            Acheter
                        </Button>
                    </div>
                </Card.Body>
            </Card>

            {/* Section Rendu Conditionnel pour le Prénom */}
            <div className="text-center p-3" style={{ background: '#edf2f7', borderRadius: '12px', minWidth: '20rem' }}>
                <h3 className="fw-bold mb-2" style={{ color: '#2d3748' }}>
                    {firstName ? `Bonjour, ${firstName} !` : "Bonjour !"}
                </h3>
                
                {/* L'image s'affiche uniquement si firstName contient du texte */}
                {firstName && (
                    <img 
                        src="/moi.jpeg" 
                        alt="Avatar utilisateur" 
                        className="mt-2 rounded-circle shadow-sm"
                        style={{ width: '60px', height: '60px', objectFit: 'cover', border: '3px solid #fff' }}
                    />
                )}
            </div>

        </Container>
    );
}

export default App;
