class Usuario{
    #senha;

    constructor(senha){
        this.#senha = senha
    }

    auntenticar(senha){
        return senha == this.#senha
    }

    alterarSenha(senhaAtual, novaSenha){
        if(senhaAtual == this.#senha)
            this.#senha = novaSenha
    }
}
