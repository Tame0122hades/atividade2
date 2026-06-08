class Produto{
    static totalProdutos = 0

    constructor(nome, preco, quant){
        this.quant = quant
        this.nome = nome
        this.preco = preco

        Produto.totalProdutos += quant
    }

    static obterTotal(){
        return Produto.totalProdutos
    }

    calcualarValorEstoque(){
        return this.preco * this.quant
    }
}

let produto = new Produto('suco', 46, 89)
let produto2 = new Produto('agua', 20, 70)
console.log(Produto.obterTotal())