import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-quest-card',
  imports: [],
  templateUrl: './quest-card.html',
  styleUrl: './quest-card.css'
})
export class QuestCardComponent {
  @Input() title = '';
  @Input() reward = 0;
  @Input() completed = false;

  @Output() completedQuest = new EventEmitter<void>();

  completeQuest() {
    this.completedQuest.emit();
  }
}