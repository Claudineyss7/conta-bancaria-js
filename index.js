/*comparando livros*/

class Livro {
    titulo;
    autor;

    constructor(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
    }

   
}

function compara(l1, l2) {
        return l1.autor === l2.autor;
}

let livroA = new Livro('turma da monica', 'mauricio de sousa');
let livroB = new Livro('dragon ball', 'akira toriyama');
let livroC = new Livro('horacio', 'mauricio de sousa');

console.log(compara(livroA, livroB));
console.log(compara(livroA, livroC));
