import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-business-card',
  imports: [FormsModule],
  templateUrl: './business-card.component.html',
  styleUrl: './business-card.component.css'
})
export class BusinessCardComponent {
  name:string='';
  jobTitle:string='';
  email:string='';
  phoneNumber:string='';
  companyName:string='';
  imageUrl:string='';
  motto: string = '';
  description: string = '';
  followers: number = 0;
  following: number = 0;
  projects: number = 0;
  facebookUrl: string = '';
  googleUrl: string = '';
  twitterUrl: string = '';

}
