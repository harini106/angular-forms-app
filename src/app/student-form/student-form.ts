import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  name: string = "";
  email: string = "";
  course: string = "";

  submitForm() {
    alert("Form Submitted Successfully!");
  }
}
