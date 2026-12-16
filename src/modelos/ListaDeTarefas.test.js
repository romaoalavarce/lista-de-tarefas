import ListaDeTarefas, { criarTarefa } from './ListaDeTarefas.js';
import Tarefa from './Tarefa.js';
import TarefaRecorrente from './TarefaRecorrente.js';

const HOJE = new Date(2026, 10, 10); // 10 de novembro de 2026 (o mês começa em 0)


test('a lista começa vazia', () => {
  const lista = new ListaDeTarefas();
  expect(lista.tarefas).toEqual([]);
});

test('adicionar dá um número a cada tarefa', () => {
  const lista = new ListaDeTarefas();
  const luz = lista.adicionar(new Tarefa({ titulo: 'Pagar a conta de luz' }));
  const racao = lista.adicionar(new Tarefa({ titulo: 'Comprar ração do gato' }));
  expect(luz.id).toBe(1);
  expect(racao.id).toBe(2);
  expect(lista.tarefas.length).toBe(2);
});

test('buscar acha a tarefa pelo número', () => {
  const lista = new ListaDeTarefas();
  lista.adicionar(new Tarefa({ titulo: 'Pagar a conta de luz' }));
  lista.adicionar(new Tarefa({ titulo: 'Comprar ração do gato' }));
  expect(lista.buscar(2).titulo).toBe('Comprar ração do gato');
  expect(lista.buscar(99)).toBe(undefined);
});

test('concluir a recorrente acrescenta a próxima', () => {
  const lista = new ListaDeTarefas();
  lista.adicionar(
    new TarefaRecorrente({
      titulo: 'Regar as plantas',
      prazo: '2026-11-10',
      frequencia: 'semanal',
    }),
  );
  lista.concluir(1, HOJE);
  expect(lista.tarefas.length).toBe(2);
  expect(lista.buscar(1).concluida).toBe(true);
  expect(lista.buscar(2).prazo).toBe('2026-11-17');
});

test('concluir uma tarefa comum não acrescenta nada', () => {
  const lista = new ListaDeTarefas();
  lista.adicionar(new Tarefa({ titulo: 'Pagar a conta de luz' }));
  lista.concluir(1, HOJE);
  expect(lista.tarefas.length).toBe(1);
  expect(lista.buscar(1).concluida).toBe(true);
});


test('remover tira a tarefa da lista', () => {
  const lista = new ListaDeTarefas();
  lista.adicionar(new Tarefa({ titulo: 'Pagar a conta de luz' }));
  lista.adicionar(new Tarefa({ titulo: 'Comprar ração do gato' }));
  lista.remover(1);
  expect(lista.tarefas.length).toBe(1);
  expect(lista.buscar(1)).toBe(undefined);
});

test('criarTarefa escolhe a forma pelos dados', () => {
  const regar = criarTarefa({
    titulo: 'Regar as plantas',
    prazo: '2026-11-10',
    frequencia: 'semanal',
  });
  const luz = criarTarefa({ titulo: 'Pagar a conta de luz' });
  expect(regar.frequencia).toBe('semanal');
  expect(luz.frequencia).toBe(undefined);
});

test('a lista recusa duas pendentes com o mesmo título', () => {
  const lista = new ListaDeTarefas();
  lista.adicionar(new Tarefa({ titulo: 'Pagar a conta de luz' }));
  expect(() => lista.adicionar(new Tarefa({ titulo: 'PAGAR A CONTA DE LUZ' }))).toThrow(
    'Já existe uma tarefa pendente com esse título.',
  );
  expect(lista.tarefas.length).toBe(1);
});

test('o título de uma tarefa concluída pode voltar', () => {
  const lista = new ListaDeTarefas();
  lista.adicionar(new Tarefa({ titulo: 'Pagar a conta de luz', concluida: true }));
  lista.adicionar(new Tarefa({ titulo: 'Pagar a conta de luz' }));
  expect(lista.tarefas.length).toBe(2);
});

test('importar pula as tarefas com problema e conta as que entraram', () => {
  const lista = new ListaDeTarefas();
  const quantas = lista.importar([
    { titulo: 'Pagar a conta de luz' },
    { titulo: '' },
    { titulo: 'pagar a conta de luz' },
    { titulo: 'Regar as plantas', prazo: '2026-11-10', frequencia: 'semanal' },
  ]);
  expect(quantas).toBe(2);
  expect(lista.tarefas.length).toBe(2);
  expect(lista.buscar(2).frequencia).toBe('semanal');
});
