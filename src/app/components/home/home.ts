import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  frutas = ['Maçã', 'Banana', 'Uva', "Pera"];
  contador = 0;
  name_empresa = "Conta Comigo";
  name_pessoa = "Leonardo";
  descricao = "Você quer ter um controle financeiro personalizado para voce? Está no lugar certo!";

  incrementar(){
    this.contador++;
  }

  diminuir(){
    if(this.contador > 0)
      this.contador--;
  }

  adicionarFruta(){
    this.frutas.push('Laranja');
  }

  removerFruta(){
    if(this.frutas.length > 0){
      this.frutas.pop()
    }
  }
}
