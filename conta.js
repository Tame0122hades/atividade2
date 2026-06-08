class ContaBancaria{
    #saldo;

    constructor(saldoInicial = 0){
        if(saldoInicial < 0){
            throw new Error('O saldo não pode ser negativo')
        }

        this.#saldo = saldoInicial
    }

    static converterParaDolarCanadense(valor){
        return valor / 3.72
    }

    get mostrarSaldo(){
        return this.#saldo
    }

    depositar(deposito){
        if(deposito > 0 && !isNaN(deposito)){
            this.#saldo += deposito
        }
    }

    sacar(saque){
        if(isNaN(saque) || saque <= 0){
            return `Valor de saque invalido`
        }

        if(saque > this.#saldo){
            return `Saldo insuficiente`
        }

        this.#saldo -= saque
    }
}