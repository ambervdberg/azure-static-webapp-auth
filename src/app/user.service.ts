import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private userProfile: any = null;

  async fetchUserProfile() {
    const resp = await fetch('/.auth/me');
    const data = await resp.json();
    this.setUserProfile(data.clientPrincipal);
  }

  hasRole(role: string): boolean {
    const user = this.getUserProfile();
    if (!user) {
      return false;
    }
    return user?.roles.includes(role);
  }

  isAuthenticated(): boolean {
    const user = this.getUserProfile();
    return !!user;
  }

  logout() {
    window.location.href = '/.auth/logout';
    this.setUserProfile(null);
  }

  private getUserProfile() {
    return this.userProfile;
  }

  private setUserProfile(userProfile: any) {
    this.userProfile = userProfile;
  }
}
