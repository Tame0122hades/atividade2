class Animal{
    constructor(nome, som){
        this._nome = nome
        this._som = som
    }

    emitirSom(){
        throw new Error(`emitirSom() deve ser implementado por subcalsse da classe Animal`)
    }
}

class Cachorro extends Animal{
    constructor(nome, som, raca){
        super(nome, som)
        this._raca = raca
    }

    emitirSom(){
        return this._som
    }
}

const animal = new Animal('Jorge', 'oi')
const cachorro = new Cachorro('Francisco', 'Ou ou', 'buldog')

console.log(cachorro.emitirSom())
console.log(animal.emitirSom())