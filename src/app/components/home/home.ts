import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';

interface Lancamento {
  id: number;
  tipo: 'receita' | 'despesa';
  descricao: string;
  valor: number;
  data: string;
}

@Component({
  imports: [DatePipe],
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly chaveArmazenamento = 'conta-comigo-lancamentos';
  lancamentos: Lancamento[] = this.carregarLancamentos();
  mensagem = '';
  readonly hoje = new Date().toISOString().slice(0, 10);
  filtro: 'todos' | 'receita' | 'despesa' = 'todos';

  get receita(): number {
    return this.lancamentos
      .filter((item) => item.tipo === 'receita')
      .reduce((total, item) => total + item.valor, 0);
  }

  get despesa(): number {
    return this.lancamentos
      .filter((item) => item.tipo === 'despesa')
      .reduce((total, item) => total + item.valor, 0);
  }

  get saldo(): number {
    return this.receita - this.despesa;
  }

  get lancamentosFiltrados(): Lancamento[] {
    return this.filtro === 'todos'
      ? this.lancamentos
      : this.lancamentos.filter((item) => item.tipo === this.filtro);
  }

  adicionarLancamento(tipo: string, descricao: string, valorTexto: string, data: string): boolean {
    const valor = Number(valorTexto);
    const texto = descricao.trim();
    if (
      !texto ||
      !Number.isFinite(valor) ||
      valor <= 0 ||
      !data ||
      (tipo !== 'receita' && tipo !== 'despesa')
    ) {
      this.mensagem = 'Preencha a descrição, a data e um valor maior que zero.';
      return false;
    }

    this.lancamentos = [
      { id: Date.now(), tipo, descricao: texto, valor, data },
      ...this.lancamentos,
    ];
    this.salvarLancamentos();
    this.mensagem = 'Lançamento salvo com sucesso.';
    return true;
  }

  removerLancamento(id: number): void {
    this.lancamentos = this.lancamentos.filter((item) => item.id !== id);
    this.salvarLancamentos();
    this.mensagem = 'Lançamento removido.';
  }

  formatarMoeda(valor: number): string {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
  }

  private carregarLancamentos(): Lancamento[] {
    try {
      if (typeof window === 'undefined') return [];
      const dados = window.localStorage.getItem(this.chaveArmazenamento);
      if (!dados) return [];
      const itens: unknown = JSON.parse(dados);
      if (!Array.isArray(itens)) return [];
      return itens.filter(
        (item): item is Lancamento =>
          item &&
          typeof item.id === 'number' &&
          (item.tipo === 'receita' || item.tipo === 'despesa') &&
          typeof item.descricao === 'string' &&
          typeof item.valor === 'number' &&
          typeof item.data === 'string',
      );
    } catch {
      return [];
    }
  }

  private salvarLancamentos(): void {
    try {
      if (typeof window === 'undefined') return;
      window.localStorage.setItem(this.chaveArmazenamento, JSON.stringify(this.lancamentos));
    } catch {
      this.mensagem = 'Não foi possível salvar no navegador. Verifique o espaço disponível.';
    }
  }
}
