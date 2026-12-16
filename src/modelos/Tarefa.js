import {
  pesoDaPrioridade,
  situacaoDoPrazo,
  textoDoPrazo,
} from '../regras/prazos.js';
import ErroDeTarefa from './ErroDeTarefa.js';
import { ehDataValida } from '../utils/datas.js';

export default class Tarefa {
    constructor(dados) {
    this.titulo = (dados.titulo ?? '').trim();
    this.prioridade = dados.prioridade ?? 'media';
    this.prazo = dados.prazo ?? null;
    this.concluida = dados.concluida ?? false;
    this.validar();
  }


  
  validar() {
    if (this.titulo === '') {
      throw new ErroDeTarefa('Escreva o título da tarefa.', 'titulo');
    }

    if (this.titulo.length < 3) {
      throw new ErroDeTarefa(
        'O título precisa de pelo menos 3 letras.',
        'titulo'
      );
    }

    if (!['alta', 'media', 'baixa'].includes(this.prioridade)) {
      throw new ErroDeTarefa(
        'Escolha a prioridade: alta, média ou baixa.',
        'prioridade'
      );
    }

    if (this.prazo !== null && !ehDataValida(this.prazo)) {
      throw new ErroDeTarefa(
        'Use uma data no formato AAAA-MM-DD.',
        'prazo'
      );
    }
  }


  concluir() {
    this.concluida = true;
  return null;
}

  get rotuloDaPrioridade() {
    switch (this.prioridade) {
      case 'alta':
        return 'Alta';
      case 'media':
        return 'Média';
      case 'baixa':
        return 'Baixa';
      default:
        return 'Sem prioridade';
    }
  }

  get peso() {
    return pesoDaPrioridade(this.prioridade);
  }

  situacao(hoje) {
    if (this.concluida) {
        return 'concluida';
  }

  return situacaoDoPrazo(this.prazo, hoje);
}
    prazoEmTexto(hoje) {
        if (this.concluida) {
    return 'Concluída';
  }

  return textoDoPrazo(this.prazo, hoje);
}
}