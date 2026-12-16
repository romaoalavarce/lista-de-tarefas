import Tarefa from './Tarefa.js';
import ErroDeTarefa from './ErroDeTarefa.js';

const HOJE = new Date(2026, 10, 10);

test('a tarefa guarda o que recebeu', () => {
  const luz = new Tarefa({
    titulo: 'Pagar a conta de luz',
    prioridade: 'alta',
    prazo: '2026-11-12',
  });
  expect(luz.titulo).toBe('Pagar a conta de luz');
  expect(luz.prioridade).toBe('alta');
  expect(luz.prazo).toBe('2026-11-12');
  expect(luz.concluida).toBe(false);
});
test('sem prioridade nem prazo, a tarefa é média, sem prazo e pendente', () => {
  const racao = new Tarefa({ titulo: 'Comprar ração do gato' });

  expect(racao.prioridade).toBe('media');
  expect(racao.prazo).toBe(null);
  expect(racao.concluida).toBe(false);
});

test('concluir marca a tarefa como concluída', () => {
  const regar = new Tarefa({ titulo: 'Regar as plantas' });
  regar.concluir();
  expect(regar.concluida).toBe(true);
});
test.each([
  ['alta', 'Alta'],
  ['media', 'Média'],
  ['baixa', 'Baixa'],
])('o rótulo da prioridade %s é %s', (prioridade, rotulo) => {
  const prova = new Tarefa({ titulo: 'Estudar para a prova', prioridade: prioridade });
  expect(prova.rotuloDaPrioridade).toBe(rotulo);
});

test.each([
  ['alta', 3],
  ['media', 2],
  ['baixa', 1],
])('o peso da prioridade %s é %s', (prioridade, peso) => {
  const tarefa = new Tarefa({ titulo: 'Estudar', prioridade });
  expect(tarefa.peso).toBe(peso);
});

test('a situação da tarefa é atrasada', () => {
  const tarefa = new Tarefa({
    titulo: 'Estudar',
    prazo: '2026-11-08'
  });

  expect(tarefa.situacao(HOJE)).toBe('atrasada');
});

test('a situação da tarefa é vence-hoje', () => {
  const tarefa = new Tarefa({
    titulo: 'Estudar',
    prazo: '2026-11-10'
  });

  expect(tarefa.situacao(HOJE)).toBe('vence-hoje');
});

test('a situação da tarefa é em-dia', () => {
  const tarefa = new Tarefa({
    titulo: 'Estudar',
    prazo: '2026-11-15'
  });

  expect(tarefa.situacao(HOJE)).toBe('em-dia');
});

test('o prazo da tarefa aparece em texto', () => {
  const tarefa = new Tarefa({
    titulo: 'Estudar',
    prazo: '2026-11-15'
  });

  expect(tarefa.prazoEmTexto(HOJE)).toBe('Vence em 5 dias');
});

test('a situação da tarefa concluída é concluida', () => {
  const tarefa = new Tarefa({
    titulo: 'Estudar',
    prazo: '2026-11-09',
    concluida: true
  });

  expect(tarefa.situacao(HOJE)).toBe('concluida');
});

test('o prazo da tarefa concluída é Concluída', () => {
  const tarefa = new Tarefa({
    titulo: 'Estudar',
    prazo: '2026-11-09',
    concluida: true
  });

  expect(tarefa.prazoEmTexto(HOJE)).toBe('Concluída');
});
test('concluir uma tarefa comum devolve null', () => {
  const luz = new Tarefa({ titulo: 'Pagar a conta de luz' });
  expect(luz.concluir()).toBe(null);
});

test('a tarefa recusa o título vazio', () => {
  expect(() => new Tarefa({ titulo: '   ' })).toThrow('Escreva o título da tarefa.');
  expect(() => new Tarefa({ titulo: '   ' })).toThrow(ErroDeTarefa);
});

test('a tarefa guarda o título sem os espaços das pontas', () => {
  const regar = new Tarefa({ titulo: '  Regar as plantas  ' });
  expect(regar.titulo).toBe('Regar as plantas');
});


test('título com menos de 3 letras gera erro', () => {
  expect(() => new Tarefa({ titulo: 'ab' })).toThrow(
    'O título precisa de pelo menos 3 letras.'
  );
});

test('prioridade inválida gera erro', () => {
  expect(() => new Tarefa({
    titulo: 'Estudar',
    prioridade: 'urgente'
  })).toThrow('Escolha a prioridade: alta, média ou baixa.');
});

test('prazo inválido gera erro', () => {
  expect(() => new Tarefa({
    titulo: 'Estudar',
    prazo: '10/11/2026'
  })).toThrow('Use uma data no formato AAAA-MM-DD.');
});

test('título Pão é válido', () => {
  expect(() => new Tarefa({ titulo: 'Pão' })).not.toThrow();
});
