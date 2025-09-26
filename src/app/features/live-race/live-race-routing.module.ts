import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LiveRaceComponent } from './live-race/live-race.component';

const routes: Routes = [
  { path: '', redirectTo: 'live-race', pathMatch: 'full' },
  { path: 'live-race', component: LiveRaceComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LiveRaceRoutingModule {}