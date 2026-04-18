// Backend para Fusa Explorer - API de lugares turísticos de Fusagasugá

const express = require('express');
const app = express();
const PORT = 8080;

// Permitir peticiones desde React
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

app.use(express.json());

// Lugares turísticos de Fusagasugá
let lugares = [
    { id: 1, nombre: "Parque Natural Chicaque", descripcion: "Bosque de niebla y cascadas", categoria: "naturaleza", calificacion: 4.8 },
    { id: 2, nombre: "Cascada La Chorrera", descripcion: "Cascada de 50 metros", categoria: "aventura", calificacion: 4.9 },
    { id: 3, nombre: "Centro Histórico", descripcion: "Arquitectura colonial", categoria: "cultura", calificacion: 4.5 },
    { id: 4, nombre: "Finca El Paraíso", descripcion: "Cultivos orgánicos", categoria: "gastronomía", calificacion: 4.7 }
];

// Obtener todos los lugares
app.get('/api/lugares', (req, res) => {
    res.json(lugares);
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(` Fusa Explorer Backend corriendo en http://localhost:${PORT}`);
    console.log(` Lugares: http://localhost:${PORT}/api/lugares`);
});