import { Injectable } from '@angular/core';
import { AppConfigurationClient } from '@azure/app-configuration';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FeatureFlagService {
  private readonly appConfigClient: AppConfigurationClient;

  isBetaPageEnabled: boolean = false;
  showMaintenanceBanner: boolean = false;

  constructor() {
    this.appConfigClient = new AppConfigurationClient(
      environment.appConfigConnectionString,
    );
  }

  async loadFlags(): Promise<void> {
    await Promise.allSettled([
      this.loadBetaFlag(),
      this.loadMaintenanceBannerFlag(),
    ]).catch((err) => {
      console.error('Error loading feature flags', err);
      this.isBetaPageEnabled = false;
      this.showMaintenanceBanner = false;
    });
  }

  private loadBetaFlag(): Promise<void> {
    return this.fetchFeatureFlag('.appconfig.featureflag/EnableBetaFeature')
      .then((flag) => {
        this.isBetaPageEnabled = flag.enabled;
      })
      .catch((err) => {
        console.error('Error loading beta flag', err);
        this.isBetaPageEnabled = false;
      });
  }

  private loadMaintenanceBannerFlag(): Promise<void> {
    return this.fetchFeatureFlag('.appconfig.featureflag/ShowMaintenanceBanner')
      .then((flag) => {
        this.showMaintenanceBanner = flag.enabled;
      })
      .catch((err) => {
        console.error('Error loading maintenance banner flag', err);
        this.showMaintenanceBanner = false;
      });
  }

  private fetchFeatureFlag(
    flagName: string,
  ): Promise<{ enabled: boolean; description?: string }> {
    return this.appConfigClient
      .getConfigurationSetting({ key: flagName })
      .then((setting) => {
        const value = setting.value ?? '{}';
        return JSON.parse(value);
      })
      .catch((err) => {
        console.error(`Error fetching feature flag ${flagName}`, err);
        return { enabled: false };
      });
  }
}
