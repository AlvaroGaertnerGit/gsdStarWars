import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CursorService {

  color = signal('#FFE81F');

  setColor(color: string) {
    this.color.set(color);
  }

}