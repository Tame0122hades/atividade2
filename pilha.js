class Pilha{
    #pilha = []

    empilhar(item){
        this.#pilha.push(item)
        return item
    }

    desempilhar(){
        return this.#pilha.pop()
    }

    topo(){
        return this.#pilha.length == 0 ? "A pilha está vazia" : this.#pilha[this.#pilha.length - 1]
    }

    estaVazia(){
        return this.#pilha.length == 0
    }

    get tamanho(){
        return this.#pilha.length
    }
}