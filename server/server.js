
const express = require('express');

const livroController = require('../controller/livroController');

const app = express();

const PORTA = process.env.PORT;

// Permite receber dados em JSON
app.use(express.json());

// Rota para listar todos os livros
app.get('/livros', livroController.listar);

// Rota para buscar livro pelo ID
app.get('/livros/:id', livroController.buscar);

// Rota para cadastrar um novo livro
app.post('/livros', livroController.cadastrar);

// Iniciar servidor
app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
