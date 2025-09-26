import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Drone } from '../models/Drone';
import { TrackConfig } from '../models/TrackConfig';

@Component({
  selector: 'app-drone',
  templateUrl: './drone.component.html',
  styleUrl: './drone.component.scss'
})
export class DroneComponent {
  @Input()
  drone!: Drone;

  @Output()
  onDroneLaunched = new EventEmitter<void>();

  @Input()
  trackConfig!: TrackConfig;


  launchDrone() {
    if (this.drone.flying) {
      return;
    }
    this.onDroneLaunched.emit();
    this.drone.flying = true;
  }
}
