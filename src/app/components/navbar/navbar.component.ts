import {Component, OnInit} from '@angular/core';
import {AuthService} from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isAuthenticated = false;
  userEmail: string | null = null;

  constructor(private authService: AuthService) {
  }

  ngOnInit() {
    this.authService.authState$.subscribe(isLoggedIn => {
      this.isAuthenticated = isLoggedIn;
      if (isLoggedIn) {
        this.userEmail = this.authService.getLoggedInEmail();
      } else {
        this.userEmail = this.authService.getLoggedInEmail();
      }
    });
  }

  logout() {
    this.authService.logout();
  }
}
