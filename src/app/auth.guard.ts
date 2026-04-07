import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {

    // check token in browser
    const token = localStorage.getItem('token');

    if (token) {
      // user logged in
      return true;
    } else {
      // not logged in → go to login page
      this.router.navigate(['/']);
      return false;
    }
  }
}