import { Component, Input, Output, EventEmitter } from '@angular/core';

export interface Drone {
  id: number;
  position: { x: number; y: number };
  status: string;
  currentStep: number;
}

@Component({
  selector: 'app-scoreboard-modal',
  templateUrl: './scoreboard-modal.component.html',
  styleUrl: './scoreboard-modal.component.scss'
})
export class ScoreboardModalComponent {
  @Input() winnersArray: number[] = [];
  @Output() closeModalEvent = new EventEmitter<void>();

  get winner(): number | undefined {
    return this.winnersArray[0];
  }



  getOrdinalSuffix(num: number): string {
    const j = num % 10;
    const k = num % 100;
    if (j === 1 && k !== 11) return 'st';
    if (j === 2 && k !== 12) return 'nd';
    if (j === 3 && k !== 13) return 'rd';
    return 'th';
  }

  closeModal(): void {
    this.closeModalEvent.emit();
  }
}
