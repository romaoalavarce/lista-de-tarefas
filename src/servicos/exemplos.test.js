import ErroDeTarefa from '../modelos/ErroDeTarefa.js';
import { buscarExemplos, converterTodo } from './exemplos.js';
// Uma resposta de mentira: tem o ok, o status e o json() de uma resposta do fetch.
class RespostaFalsa {
  constructor(status, dados) {
    this.status = status;
    this.ok = status === 200;
    this.dados = dados;
  }

  async json() {
    return this.dados;
  }
}


const DA_API = {
  todos: [
    {
      id: 1,
      todo: 'Do something nice for someone you care about',
      completed: false,
      userId: 152,
    },
    { id: 4, todo: 'Watch a documentary', completed: false, userId: 84 },
  ],
  total: 254,
  skip: 0,
  limit: 2,
};

test('buscarExemplos devolve as tarefas que vieram da API', async () => {
  async function buscarQueDaCerto(url) {
    return new RespostaFalsa(200, DA_API);
  }
  const exemplos = await buscarExemplos(buscarQueDaCerto);
  expect(exemplos.length).toBe(2);
});

test('buscarExemplos avisa quando o servidor responde com erro', async () => {
  async function buscarComErro(url) {
    return new RespostaFalsa(500, null);
  }
  await expect(buscarExemplos(buscarComErro)).rejects.toThrow('respondeu 500');
});

test('buscarExemplos avisa quando falta internet', async () => {
  async function buscarSemInternet(url) {
    throw new TypeError('Failed to fetch');
  }

  await expect(buscarExemplos(buscarSemInternet))
    .rejects.toThrow(ErroDeTarefa);

  await expect(buscarExemplos(buscarSemInternet))
    .rejects.toThrow('Sem conexão');
});

test('converterTodo transforma os dados da API em uma tarefa', () => {
  const resultado = converterTodo({
    id: 4,
    todo: 'Watch a documentary',
    completed: false,
    userId: 84
  });

  expect(resultado).toEqual({
    titulo: 'Watch a documentary',
    prioridade: 'media',
    prazo: null
  });
});

test('buscarExemplos devolve somente as tarefas pendentes convertidas', async () => {
  async function buscarComPendentesEConcluidas(url) {
    return new RespostaFalsa(200, {
      todos: [
        { id: 1, todo: 'Tarefa concluída', completed: true, userId: 1 },
        { id: 2, todo: 'Tarefa pendente', completed: false, userId: 1 }
      ]
    });
  }

  const resultado = await buscarExemplos(buscarComPendentesEConcluidas);

  expect(resultado).toEqual([
    {
      titulo: 'Tarefa pendente',
      prioridade: 'media',
      prazo: null
    }
  ]);
});