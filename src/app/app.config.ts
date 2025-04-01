import {
  ApplicationConfig,
  provideZoneChangeDetection,
  provideAppInitializer,
  inject,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { FeatureFlagService } from './services/feature-flag.service';

async function initializeFeatureFlags(ffService: FeatureFlagService) {
  return ffService.loadFlags();
}

function initializeApp() {
  return async () => {
    const ffService = inject(FeatureFlagService);
    await initializeFeatureFlags(ffService);
  };
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAppInitializer(initializeApp()),
  ],
};
