import { Injectable } from '@angular/core';

interface ApiConfig {
  featureFlags: {
    enableBetaHomePage: boolean;
    showMaintenanceBanner: boolean;
  };
}

const ERROR_FETCHING_FLAGS = 'Error fetching feature flags:';

@Injectable({ providedIn: 'root' })
export class FeatureFlagService {
  isBetaPageEnabled?: boolean;
  showMaintenanceBanner?: boolean;

  async loadFlags() {
    return fetch('/api/GetAppConfig')
      .then((response) => response.json())
      .then((result: ApiConfig) => {
        console.log('Feature flags:', result);
        this.isBetaPageEnabled = result.featureFlags.enableBetaHomePage;
        this.showMaintenanceBanner = result.featureFlags.showMaintenanceBanner;
      })
      .catch((error) => {
        console.error(ERROR_FETCHING_FLAGS, error);
      });
  }
}
