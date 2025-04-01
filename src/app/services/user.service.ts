import { Injectable } from '@angular/core';
import { UserRole } from '../types/user-role.type';
import { UserProfile } from './user-profile.interface';
import { NavigationService } from './navigation.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private userProfile: UserProfile | null = null;

  constructor(private readonly navigationService: NavigationService) {}

  async fetchUserProfile() {
    const resp = await fetch('/.auth/me');
    const data = await resp.json();
    this.setUserProfile(data.clientPrincipal);
  }

  hasRole(role: UserRole): boolean {
    const user = this.getUserProfile();
    if (!user) {
      return false;
    }
    return user?.userRoles.includes(role);
  }

  isAuthenticated(): boolean {
    const user = this.getUserProfile();
    return !!user;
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

  private getUserProfile(): UserProfile | null {
    return this.userProfile;
  }

  private setUserProfile(userProfile: UserProfile | null) {
    this.userProfile = userProfile;
  }
}
