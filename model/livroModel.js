
const conexao = require('./conexao');

// Listar todos os livros
async function listarTodos() {
    const sql = 'SELECT * FROM livro ORDER BY titulo';

    const [linhas] = await conexao.query(sql);

    return linhas;
}

// Buscar livro pelo ID
async function buscarPorId(id) {
    const sql = 'SELECT * FROM livro WHERE id = ?';

    const [linhas] = await conexao.query(sql, [id]);

    return linhas[0];
}

// Cadastrar um novo livro
async function cadastrar(dados) {
    const sql = `
        INSERT INTO livro
        (titulo, autor, ano_publicacao, quantidade, data_cadastro)
        VALUES (?, ?, ?, ?, ?)
    `;

    const valores = [
        dados.titulo,
        dados.autor,
        dados.ano_publicacao,
        dados.quantidade ?? 1,
        dados.data_cadastro
    ];

    const [resultado] = await conexao.query(sql, valores);

    return resultado.insertId;
}

module.exports = {
    listarTodos,
    buscarPorId,
    cadastrar
};
