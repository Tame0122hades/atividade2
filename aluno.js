class Aluno{
    #nota = 0

    //usando Rest Parameter para agrupar vairos argumentos e "transformar" em um array, para poder usar os metodos da class Array, como o reduce
    static calcularMedia(...alunos){
        const totalSomaNota = alunos.reduce((total, aluno) => total + aluno.mostrarNota, 0)

        return totalSomaNota / alunos.length
    }

    get mostrarNota(){
        return this.#nota
    }

    set darNota(nota){
        if(nota < 0 || isNaN(nota) || nota > 10){
            this.#nota = 0
            return;
        }

        this.#nota = nota
    }
}