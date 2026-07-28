import { Component } from '@angular/core';
import { StudentForm } from './student-form/student-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentForm],
  template: `<app-student-form></app-student-form>`
})
export class App {}