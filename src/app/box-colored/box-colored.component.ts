import { Component } from '@angular/core';

@Component({
  selector: 'app-box-colored',
  imports: [],
  templateUrl: './box-colored.component.html',
  styleUrl: './box-colored.component.css'
})
export class BoxColoredComponent {
   currentColor: string = 'lightgray';  

  defaultColor: string = 'lightgray';  

  resetColor() {
    this.currentColor = this.defaultColor;
  }
}
