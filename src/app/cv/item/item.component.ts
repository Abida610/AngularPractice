import { Component, input, output } from '@angular/core';
import { Personne } from '../model/personne';

@Component({
  standalone: true,
  selector: 'app-item-cv',
  imports: [],
  templateUrl: './item.component.html',
  styleUrl: './item.component.css',
})
export class ItemComponent {
  personne = input.required<Personne>();
  personneSelected = output<Personne>();

  selectPersonne() {
    this.personneSelected.emit(this.personne());
  }
}