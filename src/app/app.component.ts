import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BoxColoredComponent } from './box-colored/box-colored.component';
import { BusinessCardComponent } from './business-card/business-card.component';
import { TtcCalculatorComponent } from './ttc-calculator/ttc-calculator.component';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,BoxColoredComponent,BusinessCardComponent,TtcCalculatorComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'TPAngular';
}
