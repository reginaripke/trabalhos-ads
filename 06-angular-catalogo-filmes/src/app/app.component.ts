import { Component } from '@angular/core';

// Componente raiz da aplicação: contém o cabeçalho, o menu de navegação
// e o <router-outlet> onde as demais páginas são renderizadas.
@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.component.css',
  templateUrl: './app.component.html',
})
export class AppComponent {
  // Exibida no cabeçalho por interpolação ({{ titulo }}) no template
  readonly titulo = 'Catálogo de Filmes';
}
