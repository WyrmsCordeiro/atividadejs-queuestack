// Escreva um programa contendo uma Collection Stack (Pilha) de Objetos string, para organizar a
// retirada de livros de uma pilha. O programa deverá ter um Menu que aceitará as opções 0, 1, 
// 2 e 3:
// 1: Adicionar um novo livro na pilha. Deve solicitar o nome do livro.
// 2: Listar todos os livros da Pilha
// 3: Retirar um livro da pilha 
// 0: O programa deve ser finalizado. 
// Caso a pilha esteja vazia, ao tentar retirar um livro da pilha, o programa deverá informar que
// a pilha está vazia.
// * Para resolver este exercício, não se esqueça de criar a Classe Stack

import leia = require("readline-sync");
import { Stack } from "./Stack";

let opcao: number;
let livro: string;

const listaLivros: Stack<string> = new Stack<string>();

do {
  console.log("*********MENU**********");
  console.log("1 - Adicionar novo livro na fila");
  console.log("2 - Listar todos os livros na pilha");
  console.log("3 - Retirar um livro da pilha");
  console.log("0 - Sair");
  console.log("*****************");

  opcao = leia.questionInt("Entre com a opcao desejada: ");

  switch (opcao) {

    case 1: {
      livro = leia.question("Digite o nome do livro: ");

      
      if (livro.length === 0) {
        console.log("A pilha está vazia!");
        break;
      }

      listaLivros.push(livro);
      console.log("Pilha em ordem: ");
      listaLivros.printStack();

      
      if (listaLivros.contains(livro)) {
        console.log(`Livro "${livro}" adicionado!`);
      }
      break;
    }

    case 2: {
      
      if (listaLivros.count() === 0) {
        console.log("A pilha está vazia!");
      } else {
        console.log("Lista de livros na pilha: ");
        listaLivros.printStack();
      }
      break;
    }

    case 3: {
      if (listaLivros.count() === 0) {
        console.log("A pilha está vazia!");
      } else {
        const retirado = listaLivros.pop();
        console.log(`Um livro foi retirado da pilha: ${retirado}`);
        console.log("Pilha em ordem: ");
        listaLivros.printStack();
      }
      break;
    }

    case 0: {
      console.log("Programa finalizado!");
      break;
    }

    default: {
      console.log("Opção inválida!");
      break;
    }
  }
} while (opcao !== 0);
