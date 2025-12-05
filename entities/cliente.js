class Cliente {
    constructor(codigo, nome, email, descricao, telefone, ativo, data_cadastro) {
        this.codigo = codigo;
        this.nome = nome;
        this.email = email;
        this.descricao = descricao;
        this.telefone = telefone;
        this.ativo = ativo;
        this.data_cadastro = data_cadastro;
        
    }
}

module.exports = Cliente;