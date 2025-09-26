import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LiveRaceComponent } from './live-race/live-race.component';
import { LiveRaceRoutingModule } from './live-race-routing.module';
import { DroneComponent } from './drone/drone.component';
import { HttpClientModule, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { ScoreboardModalComponent } from './scoreboard-modal/scoreboard-modal.component';



@NgModule({
  declarations: [
    LiveRaceComponent,
    DroneComponent,
    ScoreboardModalComponent
  ],
  imports: [
    LiveRaceRoutingModule,
    CommonModule,
  ],
})
export class LiveRaceModule { }
