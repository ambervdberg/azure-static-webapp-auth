import { inject } from "@angular/core";
import {
	type ActivatedRouteSnapshot,
	type CanActivateFn,
	Router,
	type RouterStateSnapshot,
} from "@angular/router";
import { UserService } from "../services/user.service";

export const authGuard: CanActivateFn = (
	_route: ActivatedRouteSnapshot,
	_state: RouterStateSnapshot,
) => {
	const userService = inject(UserService);
	const router = inject(Router);

	if (userService.isAuthenticated()) {
		return true;
	}

	router.navigate(["/home"]);
	return false;
};
