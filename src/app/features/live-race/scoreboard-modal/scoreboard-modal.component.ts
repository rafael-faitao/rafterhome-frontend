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
export class ScoreboardModalComponent  {
  @Input() winnersArray: number[] = [];
  @Output() closeModalEvent = new EventEmitter<void>();

  winner: number = -1;
  others: number[] = [];

  constructor() {
  }

  ngOnInit() {
    this.winner = this.winnersArray[0] || 0;

    if (this.winnersArray.length > 1) {
          this.others = this.winnersArray.slice(1);
    }
  }

  closeModal(): void {
    this.closeModalEvent.emit();
  }
}
