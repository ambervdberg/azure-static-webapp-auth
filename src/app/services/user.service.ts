import { Injectable, computed, inject, signal } from '@angular/core';
import { UserRole } from '../types/user-role.type';
import { UserProfile } from './user-profile.interface';
import { NavigationService } from './navigation.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly navigationService = inject(NavigationService);

  private readonly userProfileSignal = signal<UserProfile | null>(null);
  private readonly loadingSignal = signal<boolean>(false);
  private readonly errorSignal = signal<string | null>(null);

  readonly userProfile = this.userProfileSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();
  readonly isAuthenticated = computed(() => !!this.userProfileSignal());

  async loadCurrentUserProfile(abortSignal: AbortSignal | null = null) {
    try {
      this.loadingSignal.set(true);
      this.errorSignal.set(null);

      const resp = await fetch('/.auth/me', {
        cache: 'no-cache',
        signal: abortSignal,
      });

      if (!resp.ok) {
        throw new Error(`HTTP error: ${resp.status}`);
      }

      const data = await resp.json();
      this.setUserProfile(data.clientPrincipal);
    } catch (error) {
      this.errorSignal.set(
        error instanceof Error ? error.message : 'Unknown error occurred',
      );
      throw error;
    } finally {
      this.loadingSignal.set(false);
    }
  }

  hasRole(role: UserRole): boolean {
    const user = this.userProfileSignal();
    if (!user?.userRoles) {
      return false;
    }
    return user.userRoles.includes(role);
  }

  logout() {
    this.navigationService.navigateToUrl('/.auth/logout');
    this.setUserProfile(null);
  }

  login() {
    this.navigationService.navigateToUrl(
      '/.auth/login/aad?post_login_redirect_uri=/',
    );
  }

  getUserProfile(): UserProfile | null {
    return this.userProfileSignal();
  }

  private setUserProfile(userProfile: UserProfile | null) {
    this.userProfileSignal.set(userProfile);
  }
}
