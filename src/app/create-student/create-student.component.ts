import { Component } from '@angular/core';

@Component({
  selector: 'app-create-student',
  templateUrl: './create-student.component.html'
})
export class CreateStudentComponent {

  student = {
    name: '',
    age: null,
    class: ''
  };

  addStudent() {
    console.log("Student:", this.student);
  }

}