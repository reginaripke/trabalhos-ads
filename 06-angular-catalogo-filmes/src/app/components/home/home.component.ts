import { Component } from '@angular/core';

// Formato de cada item da lista de filmes exibida na tela
interface Filme {
  titulo: string;
  ano: number;
}

// HomeComponent é a página inicial da aplicação (rota "/") e concentra os
// três exemplos de data binding pedidos na atividade: interpolação,
// vinculação de evento e vinculação bidirecional, além da diretiva *ngFor.
@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.component.css',
  templateUrl: './home.component.html',
})
export class HomeComponent {
  // Propriedade usada no exemplo de vinculação de evento (event binding) e interpolação:
  // é incrementada pelo método incrementar() e exibida no template com {{ contador }}
  contador = 0;

  // Propriedade usada no exemplo de vinculação bidirecional (two-way binding) com ngModel:
  // fica sincronizada automaticamente com o valor digitado no campo de texto
  nomeDigitado = '';

  // Guarda o título do filme clicado, usada para destacar o item selecionado na lista
  // (ver [class.selecionado] no template) e para exibir a mensagem de filme selecionado
  filmeSelecionado: string | null = null;

  // Lista de filmes percorrida pela diretiva estrutural *ngFor no template,
  // que cria um <li> para cada item do array
  filmes: Filme[] = [
    { titulo: 'O Sexto Sentido', ano: 1999 },
    { titulo: 'Matrix', ano: 1999 },
    { titulo: 'Interestelar', ano: 2014 },
    { titulo: 'Harry Potter', ano: 2001 },
  ];

  // Acionado pelo evento (click) do botão; cada clique soma 1 ao contador,
  // e o Angular atualiza a tela automaticamente (interpolação) sem recarregar a página
  incrementar(): void {
    this.contador++;
  }

  // Acionado pelo evento (click) de cada item da lista; grava o título do filme
  // clicado em filmeSelecionado, o que faz o Angular reavaliar o [class.selecionado]
  // de todos os itens e destacar apenas o filme correspondente
  selecionar(filme: Filme): void {
    this.filmeSelecionado = filme.titulo;
  }
}
