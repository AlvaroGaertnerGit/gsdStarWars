import {
  Component,
  HostListener,
  signal
} from '@angular/core';
import { inject } from '@angular/core';
import { CursorService } from '../../services/cursor';

@Component({
  selector: 'app-lightsaber-cursor',
  standalone: true,
  templateUrl: './lightsaber-cursor.html',
  styleUrl: './lightsaber-cursor.scss'
})
export class LightsaberCursorComponent {
  private readonly cursorService = inject(CursorService);
  x = signal(0);

  y = signal(0);

  clicked = signal(false);

  color = this.cursorService.color;

  @HostListener('document:mousemove', ['$event'])
  move(event: MouseEvent) {

    this.x.set(event.clientX);

    this.y.set(event.clientY);

  }

  @HostListener('document:mousedown')
  down() {

    this.clicked.set(true);

  }

  @HostListener('document:mouseup')
  up() {

    this.clicked.set(false);

  }

}