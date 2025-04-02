import { inject } from "@angular/core";
import {
	type ActivatedRouteSnapshot,
	type CanActivateFn,
	Router,
	type RouterStateSnapshot,
} from "@angular/router";
import { FeatureFlagService } from "../services/feature-flag.service";

export const homeToBetaGuard: CanActivateFn = (
	_route: ActivatedRouteSnapshot,
	_state: RouterStateSnapshot,
) => {
	const featureFlagService = inject(FeatureFlagService);
	const router = inject(Router);

	if (featureFlagService.isBetaPageEnabled) {
		router.navigate(["/beta"]);
		return false;
	}

	return true;
};
