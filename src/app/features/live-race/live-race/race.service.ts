import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { io } from 'socket.io-client';
import { environment } from '../../../../../environment';

@Injectable({
  providedIn: 'root',
})
export class RaceService {
  constructor(private http: HttpClient) {}

  connectToSocket() {
    return io('http://localhost:3000', {
      path: '/race-server',


    });
  }
  createRace() {
    return this.http.post(`${environment.apiUrl}/race/start`, {});
  }

  launchDrone(raceId: string, droneIndex: number) {
    return this.http.put(`${environment.apiUrl}/race/launch/${raceId}/${droneIndex}`, {});
  }


}
