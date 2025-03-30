import { Injectable } from '@angular/core';
import { UserRole } from '../types/user-role.type';

interface UserProfile {
  identityProvider: string;
  userId: string;
  userDetails: string; // email address
  userRoles: Array<UserRole>;
}

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private userProfile: UserProfile | null = null;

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
    window.location.href = '/.auth/logout';
    this.setUserProfile(null);
  }

  login() {
    window.location.href = '/.auth/login/aad?post_login_redirect_uri=/';
  }

  private getUserProfile(): UserProfile | null {
    return this.userProfile;
  }

  private setUserProfile(userProfile: UserProfile | null) {
    this.userProfile = userProfile;
  }
}
