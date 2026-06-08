class Forma{
    calcularArea(){
        throw new Error(`Método abstrato! Deve ser implementato pelas classes filhas`);
    }
}

class Circulo extends Forma{
    constructor(raio){
        super()
        this._raio = raio
    }

    calcularArea(){
        return (Math.PI  * Math.pow(this._raio, 2)).toFixed(2)
    }
}

class Retangulo extends Forma{
    constructor(altura, base){
        super()
        this._altura = altura
        this._base = base
    }

    calcularArea(){
        return this._base * this._altura
    }
}

class Triangulo extends Forma{
    constructor(altura, base){
        super()
        this._altura = altura
        this._base = base
    }
    
    calcularArea(){
        return (this._base * this._altura) / 2
    }
}

const formas = [
    new Triangulo(12, 4),
    new Circulo(7),
    new Retangulo(6, 8)
]

formas.forEach(forma => {
    console.log(forma.calcularArea())
});