import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-xp-bar',
  imports: [],
  templateUrl: './xp-bar.html',
  styleUrl: './xp-bar.css'
})
export class XpBarComponent {
  @Input() currentXp = 0;
  @Input() maxXp = 100;

  get progressPercentage() {
    return (this.currentXp / this.maxXp) * 100;
  }
}