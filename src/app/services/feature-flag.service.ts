import { Injectable } from '@angular/core';

interface Flags {
  enableBetaHomePage: boolean;
  showMaintenanceBanner: boolean;
}

const ERROR_FETCHING_FLAGS = 'Error fetching feature flags:';

@Injectable({ providedIn: 'root' })
export class FeatureFlagService {
  isBetaPageEnabled?: boolean;
  showMaintenanceBanner?: boolean;

  async loadFlags() {
    return fetch('/api/GetAppConfig')
      .then((response) => response.json())
      .then((flags: Flags) => {
        this.isBetaPageEnabled = flags.enableBetaHomePage;
        this.showMaintenanceBanner = flags.showMaintenanceBanner;
      })
      .catch((error) => {
        console.error(ERROR_FETCHING_FLAGS, error);
      });
  }
}
