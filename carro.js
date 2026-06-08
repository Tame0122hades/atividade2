class Veiculo{
    constructor(marca, modelo, velocidade){
        this._marca = marca
        this._modelo = modelo
        this._velocidade = velocidade
    }

    acelerar(){
        this._velocidade += 10

        return `Velocidade atual ${this._velocidade}`
    }
    
    frear(){
        this._velocidade -= 10

        if(this._velocidade < 0)
            this._velocidade = 0

        return `Velocidade atual ${this._velocidade}`
    }
}

class Carro extends Veiculo{
    constructor(marca, modelo, velocidade, combustivel, litrosNoTanque){
        super(marca, modelo, velocidade)

        this._combustivel = combustivel 
        this._litrosNoTanque = litrosNoTanque
    }

    acelerar(){
        if(this._combustivel <= 0){
            return `Tanque sem combustivel`
        }

        this._velocidade += 10
        this._combustivel -= 1

        return `Combustivel: ${this._combustivel}L \n Velocidade: ${this._velocidade}Km/h`
    }
}

class CarroEletrico extends Veiculo{
    constructor(marca, modelo, velocidade, bateria, cargaDaBateria){
        super(marca, modelo, velocidade)
        
        this._bateria = bateria
        this._cargaDaBateria = cargaDaBateria
    }

    acelerar(){
        if(this._cargaDaBateria <= 0)
            return `Carga insuficiente`

        this._velocidade += 10
        this._cargaDaBateria -= 1

        return `Bateria: ${this._cargaDaBateria}% \n Velocidade: ${this._velocidade}Km/h`
    }
}