import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-become-a-volunteer',
  templateUrl: './become-a-volunteer.component.html',
  styleUrls: ['./become-a-volunteer.component.css']
})
export class BecomeAVolunteerComponent {

  onSubmit(form: NgForm) {
    if (form.valid) {
      alert('Form submitted successfully:');
      // Handle form submission logic here
    } else {
      console.log('Form is not valid');
    }
  }
}
