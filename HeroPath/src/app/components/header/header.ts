import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  showWelcomeMessage() {
    alert('Bem-vindo ao HeroPath! Sua jornada começa agora.');
  }
}