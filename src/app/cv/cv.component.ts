import { Component, signal } from '@angular/core';
import { Personne } from './model/personne';
import { ListeComponent } from './liste/liste.component';
import { DetailComponent } from './detail/detail.component';

@Component({
  standalone: true,
  selector: 'app-cv',
  imports: [ListeComponent, DetailComponent],
  templateUrl: './cv.component.html',
  styleUrls: ['./cv.component.css'],
})
export class Cv {
  personnes = signal<Personne[]>([
    new Personne(1, 'Smith', 'Anna', 25, '../../default-profile.png', 456, 'web developer'),
    new Personne(2, 'Doe', 'Jhon', 28, '../../default-profile.png', 457, 'designer'),
  ]);

  selectedPersonne = signal<Personne>(new Personne(0, '', '', 0, '', 0, ''));

  selectPersonne(personne: Personne) {
    this.selectedPersonne.set(personne);
  }
}
