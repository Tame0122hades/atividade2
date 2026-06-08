class Funcionario{
    constructor(nome, cargo, salario){
        this._nome = nome
        this._cargo = cargo
        this._salario = salario
    }
}

class Gerente extends Funcionario{
    constructor(nome, cargo, salario, bonus = 0){
        super(nome, cargo, salario)
        this._bonus = bonus
        //equipe não é passada como parametro no constructor, pois um gerente não nasce já tendo uma equipe, ele crie ela de forma de dinâmica e por meio do amor
        this.equipe = []
    }

    adicionarMebro(func){
        this.equipe.push(func)
        return `Membro adicionado com sucesso`
    }

    calcularSalarioTotal(){
        return this._salario + this._bonus
    }
}