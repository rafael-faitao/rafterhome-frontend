# Drone Racing Challenge - Frontend

A real-time drone racing visualization application built with Angular 18. Watch drones compete in live races with interactive controls and live scoreboard updates.

## Features

- 🏁 Real-time drone racing visualization
- 🚁 Individual drone launch controls
- ⚡ Launch all drones simultaneously
- 🏆 Live race results with winner modal
- 📊 Socket.io integration for real-time updates
- 🎯 Interactive race track with position tracking

## Prerequisites

- Node.js (v18 or higher)
- Angular CLI 18.2.10
- Backend API server running on `http://localhost:3000`

## Installation

1. Clone the repository
```bash
git clone <repository-url>
cd challenge-frontend
```

2. Install dependencies
```bash
npm install
```

3. Configure environment
Make sure your backend API is running on `http://localhost:3000`. The environment is configured in [src/environments/environment.ts](src/environments/environment.ts).

## Development

Run the development server:
```bash
ng serve
```

Navigate to `http://localhost:4200/`. The application will automatically reload when you make changes.

## Project Structure

```
src/
├── app/
│   ├── features/live-race/
│   │   ├── drone/                 # Individual drone component
│   │   ├── live-race/            # Main race component & service
│   │   ├── scoreboard-modal/     # Results modal
│   │   └── models/               # TypeScript interfaces
│   └── environments/             # Environment configuration
```

## Key Components

- **LiveRaceComponent**: Main race orchestration and socket management
- **DroneComponent**: Individual drone visualization and controls  
- **ScoreboardModalComponent**: Race results and winner display
- **RaceService**: API integration and socket connections

## API Integration

The app connects to a backend race server via:
- REST endpoints for race creation and drone launching
- WebSocket connections for real-time race updates
- Socket.io for bi-directional communication

## Build

Build for production:
```bash
ng build
```

Build artifacts will be stored in the `dist/` directory.

## Testing

Run unit tests:
```bash
ng test
```

## Technologies Used

- Angular 18
- TypeScript
- Socket.io Client
- SCSS
- RxJS

## Race Flow

1. Application starts and creates a new race
2. Drones appear on the track ready to launch
3. Launch individual drones or all at once
4. Watch real-time position updates as drones race
5. See winner announcement when race completes