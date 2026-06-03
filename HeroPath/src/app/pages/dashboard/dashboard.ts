import { Component } from '@angular/core';
import { XpBarComponent } from '../../components/xp-bar/xp-bar';
import { QuestCardComponent } from '../../components/quest-card/quest-card';

@Component({
  selector: 'app-dashboard',
  imports: [
    QuestCardComponent,
    XpBarComponent
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {
  userName = 'Lohran';
  userLevel = 3;
  currentXp = 70;
  maxXp = 100;

  dailyQuestTitle = 'Estudar Angular por 1 hora';
  dailyQuestReward = 50;
  dailyQuestCompleted = false;

  completeQuest() {
    this.dailyQuestCompleted = true;
    this.currentXp = this.currentXp + this.dailyQuestReward;

    if (this.currentXp >= this.maxXp) {
      this.userLevel = this.userLevel + 1;
      this.currentXp = this.currentXp - this.maxXp;
    }
  }
}