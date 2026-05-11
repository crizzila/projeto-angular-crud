import { Routes } from '@angular/router';
import { Consultar } from './pages/consultar/consultar';
import { Cadastrar } from './pages/cadastrar/cadastrar';
import { Alterar } from './pages/alterar/alterar';
import { Excluir } from './pages/excluir/excluir';

export const routes: Routes = [
  { path: '', redirectTo: 'consultar', pathMatch: 'full' },
  { path: 'consultar', component: Consultar, title: 'Consultar Clientes' },
  { path: 'cadastrar', component: Cadastrar, title: 'Cadastrar Cliente' },
  { path: 'alterar/:id', component: Alterar, title: 'Alterar Cliente' },
  { path: 'excluir/:id', component: Excluir, title: 'Excluir Cliente' },
  { path: '**', redirectTo: 'consultar' }
];