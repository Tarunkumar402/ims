import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {

  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      email: [''],
      password: ['']
    });
  }

  login() {
    console.log(this.loginForm.value);

    // 👉 simple check (fake login)
    if (this.loginForm.value.email && this.loginForm.value.password) {

      // save token (fake)
      localStorage.setItem('token', '12345');

      // 👉 navigate to dashboard
      this.router.navigate(['/dashboard']);

    } else {
      alert('Enter email & password');
    }
  }
}