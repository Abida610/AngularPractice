import { Component, input, Input } from '@angular/core';
import { Personne } from '../model/personne';

@Component({
  standalone: true,
  selector: 'app-detail-cv',
  imports: [],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.css',
})
export class DetailComponent {
  personne = input<Personne>(new Personne(0, '', '', 0, '', 0, ''));
}