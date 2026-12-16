
import Tarefa from './Tarefa.js';
import TarefaRecorrente from './TarefaRecorrente.js';
import ErroDeTarefa from './ErroDeTarefa.js';

export function criarTarefa(dados) {
  if (dados.frequencia) {
    return new TarefaRecorrente(dados);
  }
  return new Tarefa(dados);
}

export default class ListaDeTarefas {
  constructor() {
    this.tarefas = [];
    this.proximoId = 1;
  }

    adicionar(tarefa) {
    const titulo = tarefa.titulo.toLowerCase();
    const pendentes = this.tarefas.filter((outra) => !outra.concluida);
    const repetida = pendentes.some((outra) => outra.titulo.toLowerCase() === titulo);
    if (repetida) {
      throw new ErroDeTarefa('Já existe uma tarefa pendente com esse título.', 'titulo');
    }
    tarefa.id = this.proximoId;
    this.proximoId = this.proximoId + 1;
    this.tarefas.push(tarefa);
    return tarefa;
  }


  buscar(id) {
    return this.tarefas.find((tarefa) => tarefa.id === id);
  }

  concluir(id, hoje) {
    const tarefa = this.buscar(id);
    const proxima = tarefa.concluir(hoje);

    if (proxima !== null) {
      this.adicionar(proxima);
    }
  }

  remover(id) {
    this.tarefas = this.tarefas.filter(
      (tarefa) => tarefa.id !== id
    );
  }

  resumo(hoje) {
    const resultado = {
      pendentes: 0,
      atrasadas: 0,
      concluidas: 0
    };

    this.tarefas.forEach((tarefa) => {
  const situacao = tarefa.situacao(hoje);

  if (situacao === 'concluida') {
    resultado.concluidas++;
  } else {
    resultado.pendentes++;

    if (situacao === 'atrasada') {
      resultado.atrasadas++;
    }
  }
});

    
    
    return resultado;
  }

    importar(listaDeDados) {
    let quantas = 0;

    for (const dados of listaDeDados) {
      try {
        this.adicionar(criarTarefa(dados));
        quantas = quantas + 1;
      } catch (erro) {
        if (erro.name !== 'ErroDeTarefa') {
          throw erro;
        }
      }
    }

    return quantas;
  }

}
