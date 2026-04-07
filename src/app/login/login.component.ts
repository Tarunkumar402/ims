import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {

  // default values (auto-filled)
  user = {
    email: 'eve.holt@reqres.in',
    password: 'cityslicka'
  };

  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    console.log("Login button clicked");

    // use form values (IMPORTANT)
    this.auth.login(this.user).subscribe({
      
      next: (res: any) => {
        console.log("SUCCESS:", res);

        // store token
        localStorage.setItem('token', res.token);

        // navigate to dashboard
        this.router.navigate(['/dashboard']);
      },

      error: (err) => {
        console.log("ERROR:", err);
        this.error = 'Invalid Email or Password';
      }

    });
  }
}