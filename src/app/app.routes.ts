import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () => {
            return import('./dashboard/dashboard').then(m => m.Dashboard);
        }
    },
    {
        path: 'angajati',
        pathMatch: 'full',
        loadComponent: () => {
            return import('./angajati/angajati').then(m => m.Angajati);
        }
    },
    {
        path: 'echipamente',
        pathMatch: 'full',
        loadComponent: () => {
            return import('./echipamente/echipamente').then(m => m.Echipamente);
        }
    }
];
