import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component'; // Ajuste o caminho conforme sua estrutura de pastas

export const routes: Routes = [
  // 1. Rota para a Página Inicial (LoRaWAN)
  {
    path: '', // Rota vazia significa o URL base do seu app (ex: http://localhost:4200/)
    component: HomeComponent,
    title: 'LoRaWAN: Conexão IoT de Longo Alcance' // Define o título da aba do navegador
  },

  // 2. Exemplo de Rota Curinga (Opcional, mas recomendado para 404)
  // {
  //   path: '**', // Rota para qualquer coisa que não foi mapeada
  //   component: NotFoundComponent // Crie este componente para exibir "Página não encontrada"
  // },
];