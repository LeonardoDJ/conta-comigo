import { Component } from '@angular/core';
import { Home } from './components/home/home';

@Component({
  imports: [Home],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
