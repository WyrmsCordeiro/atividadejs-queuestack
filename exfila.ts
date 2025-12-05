// Escreva um programa contendo uma Collection Queue (Fila) de Objetos do tipo string, para
// organizar uma fila por ordem de chegada dos Clientes de um Banco. O programa deverá ter um
// Menu que aceitará as opções 0, 1, 2 e 3:
// 1: Adicionar um novo Cliente na fila. Deve solicitar o nome do Cliente.
// 2: Listar todos os Clientes na fila
// 3: Chamar (retirar) uma pessoa da fila 
// 0: O programa deve ser finalizado. 
// Caso a fila esteja vazia, o programa deverá informar que a fila está vazia ao tentar retirar
//  (chamar) um cliente da fila.
//* Para resolver este exercício, não se esqueça de criar a Classe Queue



import leia = require("readline-sync");
import { Queue } from "./Queue";

let opcao: number;
let cliente: string;

const listaClientes: Queue<string> = new Queue<string>();

do {
  console.log("*********MENU**********");
  console.log("1 - Adicionar cliente na fila");
  console.log("2 - Listar todos os clientes");
  console.log("3 - Retirar cliente da fila");
  console.log("0 - Sair");
  console.log("*****************");

  opcao = leia.questionInt("Entre com a opcao desejada: ");

  switch (opcao) {

    case 1: {
      cliente = leia.question("Digite o nome do cliente: ");

      
      if (cliente.length === 0) {
        console.log("Nome vazio não pode ser cadastrado!");
        break;
      }

      listaClientes.enqueue(cliente);
      console.log("Fila:");
      listaClientes.printQueue();

      
      if (listaClientes.contains(cliente) === true) {
        console.log(`Cliente "${cliente}" adicionado!`);
      }
      break;
    }

    case 2: {
      
      if (listaClientes.count() === 0) {
        console.log("A fila está vazia.");
      } else {
        console.log("Lista de clientes na fila:");
        listaClientes.printQueue();
      }
      break;
    }

    case 3: {
      if (listaClientes.count() === 0) {
        console.log("A Fila está vazia!");
      } else {
        const chamado = listaClientes.dequeue();
        console.log(`Cliente chamado: ${chamado}`);
        console.log("Fila:");
        listaClientes.printQueue();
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

    




