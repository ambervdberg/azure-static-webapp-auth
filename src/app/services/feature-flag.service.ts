import { Injectable, signal } from '@angular/core';

interface ApiConfig {
  featureFlags: {
    enableBetaHomePage: boolean;
    showMaintenanceBanner: boolean;
  };
}

const ERROR_FETCHING_FLAGS = 'Error fetching feature flags:';

@Injectable({ providedIn: 'root' })
export class FeatureFlagService {
  private readonly isBetaPageEnabledSignal = signal<boolean | undefined>(
    undefined,
  );
  private readonly showMaintenanceBannerSignal = signal<boolean | undefined>(
    undefined,
  );

  get isBetaPageEnabled(): boolean | undefined {
    return this.isBetaPageEnabledSignal();
  }

  get showMaintenanceBanner(): boolean | undefined {
    return this.showMaintenanceBannerSignal();
  }

  async loadFlags() {
    return fetch('/api/GetAppConfig')
      .then((response) => response.json())
      .then((result: ApiConfig) => {
        this.isBetaPageEnabledSignal.set(
          result.featureFlags.enableBetaHomePage,
        );
        this.showMaintenanceBannerSignal.set(
          result.featureFlags.showMaintenanceBanner,
        );
      })
      .catch((error) => {
        console.error(ERROR_FETCHING_FLAGS, error);
      });
  }
}
