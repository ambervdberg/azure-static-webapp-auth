// app.config.ts
import {
  ApplicationConfig,
  APP_INITIALIZER,
  provideZoneChangeDetection,
  provideAppInitializer,
  inject,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { FeatureFlagService } from './services/feature-flag.service';

export async function initializeFeatureFlags(ffService: FeatureFlagService) {
  return ffService.loadFlags();
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAppInitializer(async () => {
      const ffService = inject(FeatureFlagService);
      await initializeFeatureFlags(ffService);
    }),
  ],
};
