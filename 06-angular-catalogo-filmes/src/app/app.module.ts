import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
// FormsModule é necessário para habilitar a diretiva ngModel (vinculação bidirecional)
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { SobreComponent } from './components/sobre/sobre.component';

// AppModule é o módulo principal (raiz) da aplicação. Todo componente usado
// no projeto precisa estar listado em "declarations" para que o Angular o reconheça.
@NgModule({
  // Componentes que pertencem a este módulo
  declarations: [AppComponent, HomeComponent, SobreComponent],
  // Outros módulos cujas funcionalidades este módulo utiliza
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  // Componente que será inicializado quando a aplicação for carregada
  bootstrap: [AppComponent],
})
export class AppModule {}
