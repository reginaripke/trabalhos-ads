import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './components/home/home.component';
import { SobreComponent } from './components/sobre/sobre.component';

// As rotas conectam cada caminho da URL a um componente, permitindo a
// navegação entre páginas sem recarregar o navegador.
const routes: Routes = [
  { path: '', component: HomeComponent }, // rota inicial ("/") exibe o catálogo
  { path: 'sobre', component: SobreComponent }, // rota "/sobre" exibe a página Sobre
  { path: '**', redirectTo: '' }, // qualquer caminho inválido volta para a rota inicial
];

// Módulo de roteamento: registra as rotas no RouterModule e o reexporta
// para que o <router-outlet> e as diretivas routerLink fiquem disponíveis no AppModule.
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
