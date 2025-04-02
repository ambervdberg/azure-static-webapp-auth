import { inject } from "@angular/core";
import { type CanActivateFn, Router } from "@angular/router";
import { FeatureFlagService } from "../services/feature-flag.service";

export const featureFlagGuard: CanActivateFn = () => {
	const featureFlagService = inject(FeatureFlagService);
	const router = inject(Router);

	if (featureFlagService.isBetaPageEnabled) {
		return true;
	}

	router.navigate(["/"]);
	return false;
};
