import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedInEmail: string | null = null;
  private authState = new BehaviorSubject<boolean>(this.isLoggedIn());

  authState$ = this.authState.asObservable();

  login(email: string, password: string): boolean {
    const token = 'dummy-token';
    if (token) {
      localStorage.setItem('token', token);
      this.loggedInEmail = email;
      localStorage.setItem('email', email);
      this.authState.next(true); // Notify subscribers
      return true;
    }
    console.log(localStorage.getItem('email'))
    return false;
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getLoggedInEmail(): string | null {
    if (!this.loggedInEmail) {
      this.loggedInEmail = localStorage.getItem('email');
    }
    console.log(this.loggedInEmail)
    return this.loggedInEmail;
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    this.loggedInEmail = null;
    this.authState.next(false); // Notify subscribers
  }
}
