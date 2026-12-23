import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  saldo = 1500;
  receita = 2000;
  despesa = 500;
  name_empresa = "Conta Comigo";
  name_pessoa = "Leonardo";
  descricao = "Você quer ter um controle financeiro personalizado para voce? Está no lugar certo!";

  saldoAtual(){
    this.saldo = this.receita - this.despesa
  }

  constructor(){
    this.saldoAtual()
  }

  adicionarLancamento(tipo: string, descricao: string, valorTexto: string){
    const valor = Number(valorTexto);

    if(descricao.trim() === '' || !Number.isFinite(valor) || valor <= 0){
      return;
    }

    if(tipo === 'receita'){
      this.receita += valor;
    } else{
      this.despesa += valor;
    }

    this.saldo = this.receita - this.despesa;

  }
}
