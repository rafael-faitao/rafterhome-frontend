
export interface StartRaceResponseDTO {
    id: string;
    drones: {
        id: number;
    }[];
    status: string;
}