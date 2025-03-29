import { Component, Inject, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { UserService } from './user.service';
import { UserRole } from './user-role.type';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'azure-static-webapp-auth';

  constructor(private readonly userService: UserService) {}

  ngOnInit() {
    this.userService?.fetchUserProfile().catch((error) => {
      console.error('Error fetching user profile:', error);
    });
  }

  login() {
    this.userService.login();
  }

  logout() {
    this.userService?.logout();
  }

  hasRole(role: UserRole | UserRole[]): boolean {
    return Array.isArray(role)
      ? role.some((r) => this.userService?.hasRole(r))
      : (this.userService?.hasRole(role) ?? false);
  }

  isAuthenticated(): boolean {
    return this.userService?.isAuthenticated() ?? false;
  }

  get authenticated(): boolean {
    return this.isAuthenticated();
  }
}
