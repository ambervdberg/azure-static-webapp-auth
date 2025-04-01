import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
} from '@angular/core';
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
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnInit {
  title = 'azure-static-webapp-auth';

  readonly authenticated = computed(() => this.isAuthenticated());
  readonly hasAdminRole = computed(() => this.hasRole('admin'));
  readonly hasFreeRole = computed(() => this.hasRole('free'));
  readonly hasPremiumRole = computed(() => this.hasRole('premium'));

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

  private hasRole(role: UserRole | UserRole[]): boolean {
    return Array.isArray(role)
      ? role.some((r) => this.userService?.hasRole(r))
      : (this.userService?.hasRole(role) ?? false);
  }

  isAuthenticated(): boolean {
    return this.userService?.isAuthenticated() ?? false;
  }
}
