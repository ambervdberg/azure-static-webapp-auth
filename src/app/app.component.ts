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
  @Inject(UserService) private readonly userService?: UserService;

  title = 'azure-static-webapp-auth';

  ngOnInit() {
    this.userService?.fetchUserProfile().catch((error) => {
      console.error('Error fetching user profile:', error);
    });
  }

  login() {
    window.location.href = '/login';
  }

  logout() {
    this.userService?.logout();
  }

  hasRole(role: UserRole): boolean {
    return this.userService?.hasRole(role) ?? false;
  }

  isAuthenticated(): boolean {
    return this.userService?.isAuthenticated() ?? false;
  }

  get authenticated(): boolean {
    return this.isAuthenticated();
  }
}
