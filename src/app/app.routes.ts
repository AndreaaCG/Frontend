import { Routes } from '@angular/router';
import { PerfilComponent } from './components/perfil-component/perfil-component';
import { HorarioComponent } from './components/horario-component/horario-component';
import { GestionComponent } from './components/gestion-component/gestion-component';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: '/perfil'
    },
    {
        path: 'perfil',
        component: PerfilComponent,

    },
    {
        path: 'perfil/:id',
        component: PerfilComponent,
    },
    {
        path: 'horario/:id',
        component: HorarioComponent,
    },
    {
        path: ':usuarioId/gestion/:turnoId',
        component:GestionComponent,
    }
];
