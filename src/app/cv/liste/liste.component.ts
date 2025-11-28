import { Component, EventEmitter, input, Input, output, Output } from '@angular/core';
import { Personne } from '../model/personne';
import { ItemComponent } from '../item/item.component';

@Component({
  standalone: true,
  selector: 'app-liste-cv',
  imports: [ItemComponent],
  templateUrl: './liste.component.html',
  styleUrl: './liste.component.css',
})
export class ListeComponent {
  personnes = input<Personne[]>([]);
  personneSelected = output<Personne>();

  selectPersonne(selectedPersonne: Personne) {
    this.personneSelected.emit(selectedPersonne);
  }
}