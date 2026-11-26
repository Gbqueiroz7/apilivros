
const livroModel = require('../model/livroModel');

// Listar todos os livros
async function listar(req, res) {
    try {
        const livros = await livroModel.listarTodos();

        res.status(200).json(livros);

    } catch (erro) {
        console.error('Erro ao listar livros:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao consultar o banco de dados'
        });
    }
}

// Buscar livro pelo ID
async function buscar(req, res) {
    try {
        const id = req.params.id;

        const livro = await livroModel.buscarPorId(id);

        if (!livro) {
            return res.status(404).json({
                mensagem: 'Livro não encontrado'
            });
        }

        res.status(200).json(livro);

    } catch (erro) {
        console.error('Erro ao buscar livro:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao consultar o banco de dados'
        });
    }
}

// Cadastrar novo livro
async function cadastrar(req, res) {
    try {
        const dados = req.body;

        if (!dados.titulo || !dados.titulo.trim()) {
            return res.status(400).json({
                mensagem: 'O campo titulo é obrigatório'
            });
        }

        if (!dados.autor || !dados.autor.trim()) {
            return res.status(400).json({
                mensagem: 'O campo autor é obrigatório'
            });
        }

        if (
            dados.ano_publicacao === undefined ||
            dados.ano_publicacao === null ||
            dados.ano_publicacao === ''
        ) {
            return res.status(400).json({
                mensagem: 'O campo ano_publicacao é obrigatório'
            });
        }

        if (!dados.data_cadastro) {
            return res.status(400).json({
                mensagem: 'O campo data_cadastro é obrigatório'
            });
        }

        if (
            !Number.isInteger(Number(dados.ano_publicacao)) ||
            Number(dados.ano_publicacao) <= 0
        ) {
            return res.status(400).json({
                mensagem: 'O ano_publicacao deve ser um número inteiro válido'
            });
        }

        if (
            dados.quantidade !== undefined &&
            (!Number.isInteger(Number(dados.quantidade)) ||
             Number(dados.quantidade) < 1)
        ) {
            return res.status(400).json({
                mensagem: 'A quantidade deve ser um número inteiro maior que zero'
            });
        }

        const id = await livroModel.cadastrar(dados);

        res.status(201).json({
            mensagem: 'Livro cadastrado com sucesso',
            id: id
        });

    } catch (erro) {
        console.error('Erro ao cadastrar livro:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao cadastrar livro no banco de dados'
        });
    }
}

module.exports = {
    listar,
    buscar,
    cadastrar
};
