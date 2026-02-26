import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StandloneComponentComponent } from './components/standlone-component/standlone-component.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, StandloneComponentComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular-v19-app';

  get storedNumber(): number {
    console.log('Getting stored number');
    const stored = localStorage.getItem('storedNumber');
    return stored ? parseInt(stored, 10) : 0;
  }

}
