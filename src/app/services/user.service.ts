import { Injectable, computed, signal } from '@angular/core';
import { UserRole } from '../types/user-role.type';
import { UserProfile } from './user-profile.interface';
import { NavigationService } from './navigation.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly userProfileSignal = signal<UserProfile | null>(null);

  readonly isAuthenticated = computed(() => !!this.userProfileSignal());

  constructor(private readonly navigationService: NavigationService) {}

  async fetchUserProfile() {
    const resp = await fetch('/.auth/me');
    const data = await resp.json();
    this.setUserProfile(data.clientPrincipal);
  }

  hasRole(role: UserRole): boolean {
    const user = this.userProfileSignal();
    if (!user) {
      return false;
    }
    return user?.userRoles.includes(role);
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
