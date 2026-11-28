import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Prestamos } from './prestamos/prestamos';

@Component({
  imports: [RouterOutlet , Prestamos],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('linn-vaca');
}
