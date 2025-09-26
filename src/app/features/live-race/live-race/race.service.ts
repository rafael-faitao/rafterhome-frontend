import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { io } from 'socket.io-client';
import { environment } from '../../../../environments/environment';
import { StartRaceResponseDTO } from '../models/StartRaceResponseDTO';
import { Observable } from 'rxjs';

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
  createRace(): Observable<StartRaceResponseDTO> {
    return this.http.post<StartRaceResponseDTO>(`${environment.apiUrl}/race/start`, {});
  }

  launchDrone(raceId: string, droneIndex: number): Observable<any> {
    return this.http.put(`${environment.apiUrl}/race/launch/${raceId}/${droneIndex}`, {});
  }

  launchAllDrones(raceId: string): Observable<any> {
    return this.http.put(`${environment.apiUrl}/race/launchAll/${raceId}`, {});
  }

}
