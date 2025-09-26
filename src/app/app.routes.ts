import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'race',
        pathMatch: 'full'
    },
    {
        path: 'race',
        loadChildren: () => import('./features/live-race/live-race.module').then(m => m.LiveRaceModule)
    }
];
