import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { UserService } from './services/user.service';
import { UserRole } from './types/user-role.type';
import { FeatureFlagService } from './services/feature-flag.service';
import { MaintenanceBannerComponent } from './maintenance-banner/maintenance-banner.component';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, MaintenanceBannerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'azure-static-webapp-auth';

  constructor(
    private readonly userService: UserService,
    public featureFlagService: FeatureFlagService,
  ) {}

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
