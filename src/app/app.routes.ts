import { Routes } from '@angular/router';
import { Login } from './pages/login/login';

/** Lists all pages of the app with their path. */
export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
];
