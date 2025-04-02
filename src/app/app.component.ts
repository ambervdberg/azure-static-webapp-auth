import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  resource,
  signal,
} from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { UserService } from './services/user.service';
import { UserRole } from './types/user-role.type';
import { FeatureFlagService } from './services/feature-flag.service';
import { BannerComponent } from './banner/banner.component';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, BannerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  title = 'azure-static-webapp-auth';

  // Services
  readonly userService = inject(UserService);
  readonly featureFlagService = inject(FeatureFlagService);

  // Signals
  readonly hasAdminRole = computed(() => this.hasRole('admin'));
  readonly hasFreeRole = computed(() => this.hasRole('free'));
  readonly hasPremiumRole = computed(() => this.hasRole('premium'));

  readonly loadProfileState = signal<'idle' | 'loading'>('idle');

  // Resources
  readonly userProfileResource = resource({
    loader: async ({ abortSignal }) => {
      this.loadProfileState.set('loading');
      try {
        await this.userService.loadCurrentUserProfile(abortSignal);
        return this.userService.getUserProfile();
      } finally {
        this.loadProfileState.set('idle');
      }
    },
  });

  loadProfile(): void {
    this.userProfileResource.reload();
  }

  login() {
    this.userService.login();
  }

  logout() {
    this.userService.logout();
    this.loadProfile();
  }

  hasRole(role: UserRole | UserRole[]): boolean {
    return Array.isArray(role)
      ? role.some((r) => this.userService?.hasRole(r))
      : (this.userService?.hasRole(role) ?? false);
  }
}
