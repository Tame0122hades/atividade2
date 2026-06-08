class Endereco{
    constructor(rua, cidade, cep){
        this._rua = rua
        this._cidade = cidade
        this._cep = cep
    }
}

class Contato{
    constructor(telefone, email){
        this._telefone = telefone
        this._email = email
    }
}

class PerfilUsuario{
    constructor(nome, endereco, contato){
        this._nome = nome
        this._endereco = endereco
        this._contato = contato
    }

    exibirPerfil(){
        return `
            Nome: ${this._nome}
            Endereço: ${this._endereco._rua}, ${this._endereco._cidade}, ${this._endereco._cep}
            Contato: ${this._contato._telefone}, ${this._contato._email}
        `
    }
}

const endereco = new Endereco('Uma rua aleatoria de Lodres', 'Lodres', 'VampirosGays')
const contato = new Contato("9998-999", "joestarjonatha@gmail.com")
const perfil = new PerfilUsuario('Jonatha', endereco, contato)

console.log(perfil.exibirPerfil())