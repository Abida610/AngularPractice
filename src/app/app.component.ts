import { Component } from '@angular/core';
import { BoxColoredComponent } from './box-colored/box-colored.component';
import { BusinessCardComponent } from './business-card/business-card.component';
import { TtcCalculatorComponent } from './ttc-calculator/ttc-calculator.component';
import { Cv } from './cv/cv.component';

@Component({
  selector: 'app-root',
  imports: [BoxColoredComponent, BusinessCardComponent, TtcCalculatorComponent, Cv],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'TPAngular';
}
