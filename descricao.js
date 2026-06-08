class Midia{
    constructor(titulo, dataPubli){
        if(new.target == Midia){
            throw new Error("Midia é abstrata e não pode ser instanciada")
        }

        this._titulo = titulo
        this._dataPubli = dataPubli
    }

    toString(){
        throw new Error('Método abstrato! Deve ser implementato pelas classes filhas');
    }
}

class Filme extends Midia{
    constructor(titulo, duracao, dataPubli, diretor, roteirista, genero){
        super(titulo, dataPubli)

        this._duracao = duracao
        this._diretor = diretor
        this._roteirista = roteirista
        this._genero = genero
    }

    toString(){
        return `
            Filme: ${this._titulo}
            Duração(minutos): ${this._duracao}
            Publicação: ${this._dataPubli}
            Roteirista: ${this._roteirista}
            Diretor: ${this._diretor}
            Gênero: ${this._genero}
        `
    }
}

class Musica extends Midia{
    constructor(titulo, duracao, dataPubli, artistaOuBanda, album, genero){
        super(titulo, dataPubli)

        this._duracao = duracao
        this._artistaOuBanda = artistaOuBanda
        this._album = album
        this._genero = genero
    }

    toString(){
        return `
            Música: ${this._titulo}
            Duração: ${this._duracao}
            Publicação: ${this._dataPubli}
            Artista/Banda: ${this._artistaOuBanda}
            Álbum: ${this._album}
            Gênero: ${this._genero}
        `
    }
}

class Livro extends Midia{
    constructor(titulo, dataPubli, autor, numPag, numCap, genero){
        super(titulo, dataPubli)

        this._autor = autor
        this._numPag = numPag
        this._numCap = numCap
        this._genero = genero
    }

    toString(){
        return `
            Livro: ${this._titulo}
            Publicação: ${this._dataPubli}
            Autor: ${this._autor}
            Gênero: ${this._genero}
            Número de páginas: ${this._numPag}
            Número de capítulos: ${this._numCap}
        `
    }
}

const midias = [
    new Filme("Jogos Mortais 2", 
        92,
        '28/10/2005', 
        'James Wan' , 
        'Leigh Whannell',
        'Terror'
    ),

    new Musica(
        'Amiga da Minha Mulher',
        4.08,
        '2° semestre de 2011',
        'Seu Jorge',
        'Músicas Para Churrasco Vol.1',
        'MPB e Samba-Rock'
    ),

    new Livro(
        'Uzumaki',
        '12/01/1998',
        'Junji Ito',
        668,
        20,
        'Horror Cósmico'
    )
]

midias.forEach(midia => {
    console.log(midia.toString())
});