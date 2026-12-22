import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  saldo = 1500;
  receitas = 2000;
  despesas = 500;
  name_empresa = "Conta Comigo";
  name_pessoa = "Leonardo";
  descricao = "Você quer ter um controle financeiro personalizado para voce? Está no lugar certo!";

  saldoAtual(){
    this.saldo = this.receitas - this.despesas
  }

  constructor(){
    this.saldoAtual()
  }
}
