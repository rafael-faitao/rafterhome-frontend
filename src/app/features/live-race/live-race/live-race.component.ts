import { Component } from '@angular/core';
import { Drone } from '../models/Drone';
import { TrackConfig } from '../models/TrackConfig';
import { RaceService } from './race.service';
import { take } from 'rxjs';
import { DroneUpdate } from '../models/DroneUpdate';

@Component({
  selector: 'app-live-race',
  templateUrl: './live-race.component.html',
  styleUrl: './live-race.component.scss'
})
export class LiveRaceComponent {
  socket: any;
  raceId: string = '';

  constructor(private raceService: RaceService) {
    this.socket = this.raceService.connectToSocket();
  }

  ngOnInit() {

    this.raceService.createRace().subscribe((response) => {
      this.raceId = (response as string);
      this.socket.emit('joinRace', { raceId: this.raceId });
    });

    this.socket.on('drone_update', (data: DroneUpdate) => {
      this.drones[data.droneId].speedArray.push(data.timeToComplete);
      console.dir('should start now')

      setTimeout(() => {
        this.drones[data.droneId].currentStop++;
      }, data.timeToComplete);
      console.log('Drone update received:', data);
    });
    
    this.socket.on('race_started', () => {
      console.log('race started');
    })


  }

  trackConfig: TrackConfig = {
    stopWidth: 3,
    stopHeight: 3,
  };

  drones: Drone[] = [
    {
      speedArray:[],
      position: {
        x: 0,
        y: 0
      },
      active: false,
      currentStop:0
    },
    {
      speedArray:[],
      position: {
        x: 10,
        y: 1
      },
      active: false,
      currentStop:0
    },
    {
      speedArray:[],
      position: {
        x: -5,
        y: 3
      },
      active: false,
      currentStop:0
    },
    {
      speedArray:[],
      position: {
        x: 3,
        y: -2
      },
      active: false,
      currentStop:0
    }
  ];

  launchDrone(index: number) {
    this.raceService.launchDrone(this.raceId, index).subscribe((response) => {
      console.log('Drone launched:', index);
    });
  }

}
