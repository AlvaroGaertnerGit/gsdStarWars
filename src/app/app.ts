import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LightsaberCursorComponent } from './components/lightsaber-cursor/lightsaber-cursor';
import { NavbarComponent } from './components/navbar/navbar';
import { IntroComponent } from './components/intro/intro';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    IntroComponent,
    LightsaberCursorComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

  showIntro = signal(true);

  ngOnInit(): void {

    setTimeout(() => {

      this.showIntro.set(false);

    }, 5600);

  }

}