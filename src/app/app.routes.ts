import { Routes } from '@angular/router';
// A correção está nesta linha abaixo, removemos o ".component" do final:
import { DashboardComponent } from './features/dashboard/dashboard'; 

export const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' }
];