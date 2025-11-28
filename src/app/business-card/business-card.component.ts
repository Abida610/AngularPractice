import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-business-card',
  imports: [FormsModule],
  templateUrl: './business-card.component.html',
  styleUrls: ['./business-card.component.css', '../../assets/css/rotating-card.css']
})
export class BusinessCardComponent {
  name: string = '';
  jobTitle: string = '';
  imageUrl: string = '';
  motto: string = '';
  description: string = '';
  jobDescription: string = '';
}
