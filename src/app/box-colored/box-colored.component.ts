import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-box-colored',
  imports: [],
  templateUrl: './box-colored.component.html',
  styleUrl: './box-colored.component.css'
})
export class BoxColoredComponent {
  currentColor = signal<string>('lightgray');
  defaultColor: string = 'lightgray';

  resetColor() {
    this.currentColor.set(this.defaultColor);
  }

  changeColor(inputValue: HTMLInputElement) {
    this.currentColor.set(inputValue.value);
  }
}