class Pagamento{
    constructor(valor){
        this._valor = valor
    }

    processar(){
        throw new Error('Método abstrato! Deve ser implementato pelas classes filhas');
        
    }
}

class Pix extends Pagamento{
    constructor(valor, chavePix){
        super(valor)

        this._chavePix = chavePix
    }

    processar(){
        return `Pix de R$ ${this._valor} realizado com sucesso para a chave pix: ${this._chavePix}`
    }
}

class CartaoCredito extends Pagamento{
    constructor(valor, parcelas){
        super(valor)

        this._parcelas = parcelas
    }

    processar(){
        return `Compra de R$ ${this._valor} parcelada em ${this._parcelas}x de R$ ${this._valor / this._parcelas}`
    }
}

class Boleto extends Pagamento{
    constructor(valor, codigoBarras){
        super(valor)

        this._codigoBarras = codigoBarras
    }

    processar(){
        return `Pagamento no boleto de R$ ${this._valor} - Código: ${this._codigoBarras}`
    }
}

function processarTodos(pagamentos){
    pagamentos.forEach(pagamento => {
        console.log(pagamento.processar())
    });
}

const pagamentos = [
    new Pix(
        123,
        '119.388.001-76'
    ),

    new CartaoCredito(
        3000,
        12
    ),

    new Boleto(
        68,
        'ashdhaashdhgasudfao1097e2687asdha'
    )
]

processarTodos(pagamentos)