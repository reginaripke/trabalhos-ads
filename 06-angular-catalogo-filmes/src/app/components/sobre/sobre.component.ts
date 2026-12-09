import { Component } from '@angular/core';

// Segunda página da aplicação (rota /sobre). Não possui lógica própria,
// apenas um template estático explicando o projeto e demonstrando o roteamento.
@Component({
  selector: 'app-sobre',
  standalone: false,
  styleUrl: './sobre.component.css',
  templateUrl: './sobre.component.html',
})
export class SobreComponent {}
