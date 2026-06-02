import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderStatic } from './components/header_static/header_static';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderStatic],
  template: `
    <app-header-static></app-header-static>
    <!-- <app-header></app-header> -->
    <main>
      <router-outlet></router-outlet>
    </main>  
  `,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('gestiune-angajati');
}
