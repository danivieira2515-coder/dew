import { Routes } from '@angular/router';
import { CustoBeneficioComponent } from './pages/custo-beneficio/custo-beneficio.component';
import { EscritorioComponent } from './pages/escritorio/escritorio.component';

export const routes: Routes = [
  { path: '/custo-beneficio', component: CustoBeneficioComponent },
    { path: '/escritorios', component: EscritorioComponent },
  { path: '**', redirectTo: '' },
];
