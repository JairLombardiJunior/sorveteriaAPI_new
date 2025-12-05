const { pool } = require('../config');
const Sorvete = require('../entities/sorvete')

const getSorvetesDB = async () => {
    try {    
        const { rows } = await pool.query(`select p.codigo as codigo, p.nome as nome, p.descricao as descricao, p.quantidade_estoque as quantidade_estoque, 
        p.ativo as ativo, p.valor as valor, to_char(p.data_cadastro,'YYYY-MM-DD') as data_cadastro, p.categoria as categoria, c.nome as categoria_nome
        from sorvetes s
        join tamanhos t on p.tamanho = c.codigo
        order by p.codigo`);
        return rows.map((sorvete) => new Sorvete(sorvete.codigo, sorvete.nome, sorvete.descricao, 
            sorvete.quantidade_estoque, sorvete.ativo, sorvete.valor, sorvete.data_cadastro, 
            sorvete.tamanho, sorvete.tamanho_nome));        
    } catch (err) {
        throw "Erro : " + err;
    }
}

const addSorveteDB = async (body) => {
    try {   
        const { nome, descricao, quantidade_estoque, ativo, valor, data_cadastro, tamanho } = body; 
        const results = await pool.query(`INSERT INTO sorvetes (nome, descricao, quantidade_estoque, ativo, valor, data_cadastro, tamanho) 
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            returning codigo, nome, descricao, quantidade_estoque, ativo, valor, to_char(data_cadastro,'YYYY-MM-DD') as data_cadastro, tamanho`,
        [nome, descricao, quantidade_estoque, ativo, valor, data_cadastro, tamanho]);
        const sorvete = results.rows[0];
        return new Sorvete(sorvete.codigo, sorvete.nome, sorvete.descricao, sorvete.quantidade_estoque, 
            sorvete.ativo, sorvete.valor, sorvete.data_cadastro, sorvete.tamanho, "");
    } catch (err) {
        throw "Erro ao inserir o sorvete: " + err;
    }    
}

const updateSorveteDB = async (body) => {
    try {   
        const { codigo, nome, descricao, quantidade_estoque, ativo, valor, data_cadastro, tamanho }  = body; 
        const results = await pool.query(`UPDATE sorvetes set nome = $2 , descricao = $3, quantidade_estoque = $4, 
        ativo = $5, valor = $6, data_cadastro = $7, tamanho = $8 where codigo = $1 
        returning codigo, nome, descricao, quantidade_estoque, ativo, valor, to_char(data_cadastro,'YYYY-MM-DD') as data_cadastro, tamanho`,
        [codigo, nome, descricao, quantidade_estoque, ativo, valor, data_cadastro, tamanho]);        
        if (results.rowCount == 0){
            throw `Nenhum registro encontrado com o código ${codigo} para ser alterado`;
        }
        const sorvete = results.rows[0];
        return new Sorvete(sorvete.codigo, sorvete.nome, sorvete.descricao, sorvete.quantidade_estoque, 
            sorvete.ativo, sorvete.valor, sorvete.data_cadastro, sorvete.tamanho, "");
    } catch (err) {
        throw "Erro ao alterar o sorvete: " + err;
    }      
}

const deleteSorveteDB = async (codigo) => {
    try {           
        const results = await pool.query(`DELETE FROM sorvetes where codigo = $1`,
        [codigo]);
        if (results.rowCount == 0){
            throw `Nenhum registro encontrado com o código ${codigo} para ser removido`;
        } else {
            return "sorvete removido com sucesso";
        }       
    } catch (err) {
        throw "Erro ao remover o sorvete: " + err;
    }     
}

const getSorvetePorCodigoDB = async (codigo) => {
    try {           
        const results = await pool.query(`select p.codigo as codigo, p.nome as nome, p.descricao as descricao, p.quantidade_estoque as quantidade_estoque, 
        p.ativo as ativo, p.valor as valor, to_char(p.data_cadastro,'YYYY-MM-DD') as data_cadastro, p.tamanho as tamanho, c.nome as tamanho_nome
        from sorvetes s
        join tamanhos t on p.tamanho = c.codigo where p.codigo = $1`,
        [codigo]);
        if (results.rowCount == 0){
            throw "Nenhum registro encontrado com o código: " + codigo;
        } else {
            const sorvete = results.rows[0];
            return new Sorvete(sorvete.codigo, sorvete.nome, sorvete.descricao, sorvete.quantidade_estoque, 
                sorvete.ativo, sorvete.valor, sorvete.data_cadastro, sorvete.tamanho, "");
        }       
    } catch (err) {
        throw "Erro ao recuperar o sorvete: " + err;
    }     
}

module.exports = {
    getSorvetesDB, addSorveteDB, updateSorveteDB, deleteSorveteDB, getSorvetePorCodigoDB
}