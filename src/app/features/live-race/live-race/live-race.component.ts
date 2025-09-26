import { Component, EventEmitter } from '@angular/core';
import { Drone } from '../models/Drone';
import { TrackConfig } from '../models/TrackConfig';
import { RaceService } from './race.service';
import { take } from 'rxjs';
import { DroneUpdate } from '../models/DroneUpdate';
import { StartRaceResponseDTO } from '../models/StartRaceResponseDTO';

@Component({
  selector: 'app-live-race',
  templateUrl: './live-race.component.html',
  styleUrl: './live-race.component.scss'
})
export class LiveRaceComponent {
  socket: any;
  raceId: string = '';

  winnersArray: number[] = [];
  showWinnersModal = false;
  launchedDronesCount: number = 0;

  drones: Drone[] = [];
  stops = new Array(10);


  constructor(private raceService: RaceService) {
    this.socket = this.raceService.connectToSocket();
  }

  ngOnInit() {
    this.raceService.createRace().subscribe((response: StartRaceResponseDTO) => {
      this.raceId = response.id;
      this.drones = response.drones.map((drone, index) => ({
        id: drone.id,
        currentStop: 0,
        speedArray: [],
        flying: false
      }));

      this.socket.emit('joinRace', { raceId: this.raceId });
    });

    this.socket.on('drone_update', (data: DroneUpdate) => {
      this.drones[data.droneId].speedArray.push(data.timeToComplete);

      setTimeout(() => {
        this.drones[data.droneId].currentStop++;

        if (this.drones[data.droneId].currentStop == 9) {
          this.winnersArray.push(data.droneId);

          if (this.winnersArray.length == this.launchedDronesCount) {
            this.showWinnersModal = true;
          }
        }
      }, data.timeToComplete - 100);
    });
  }

  trackConfig: TrackConfig = {
    stopWidth: 3,
    stopHeight: 3,
  };

  launchDrone(index: number) {
    this.raceService.launchDrone(this.raceId, index).subscribe((response) => {
      this.launchedDronesCount++;
      this.drones[index].flying = true;
    });
  }

  resetRace() {
    this.showWinnersModal = false;
    window.location.reload();
  }

  launchAllDrones() {
    this.raceService.launchAllDrones(this.raceId).pipe(take(1)).subscribe((response) => {
      this.launchedDronesCount = this.drones.length;
      this.drones.forEach(drone => drone.flying = true);
    });
  }

}
