class Conta{
    constructor(titular, saldo, numeroConta){
        this.saldo = saldo
        this.titular = titular
        this.numeroConta = numeroConta
    }

    depositar(valor){
        if(valor > 0){
            this.saldo += valor
        }
    }

    sacar(valor){
        if(saldo < valor){
            this.saldo -= valor
        }
    }

    exibirSaldo(){
        return this.saldo
    }
}