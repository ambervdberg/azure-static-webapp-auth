import { Injectable, computed, inject, signal } from "@angular/core";
import type { UserRole } from "../types/user-role.type";
import { NavigationService } from "./navigation.service";
import type { UserProfile } from "./user-profile.interface";

@Injectable({
	providedIn: "root",
})
export class UserService {
	private readonly navigationService = inject(NavigationService);

	private readonly userProfileSignal = signal<UserProfile | null>(null);
	private readonly loadingSignal = signal<boolean>(false);
	private readonly errorSignal = signal<string | null>(null);

	readonly userProfile = this.userProfileSignal.asReadonly();
	readonly loading = this.loadingSignal.asReadonly();
	readonly error = this.errorSignal.asReadonly();
	readonly isAuthenticated = computed(() => !!this.userProfileSignal());

	/**
	 * Loads the current user's profile from the server, sets relevant signals,
	 * and updates the user's profile.
	 * @param abortSignal An optional AbortSignal to cancel the fetch request.
	 */
	public async loadCurrentUserProfile(abortSignal: AbortSignal): Promise<void> {
		this.setLoadingState(true);

		try {
			const data = await this.fetchUserProfile(abortSignal);
			this.setUserProfile(data.clientPrincipal as UserProfile);
		} catch (error) {
			this.handleError(error);
		} finally {
			this.setLoadingState(false);
		}
	}

	/**
	 * Fetches the user profile from the server.
	 * @param abortSignal An AbortSignal to cancel the fetch request.
	 * @returns A Promise containing the JSON response from the server.
	 */
	private async fetchUserProfile(
		abortSignal: AbortSignal,
	): Promise<{ clientPrincipal: unknown }> {
		const response = await fetch("/.auth/me", {
			cache: "no-cache",
			signal: abortSignal,
		});

		if (!response.ok) {
			throw new Error(`HTTP error: ${response.status}`);
		}

		return response.json();
	}

	/**
	 * Sets the loading and error signals to the specified states.
	 * When loading starts, clears any existing error.
	 * @param isLoading Whether the loading signal should be set to true or false.
	 */
	private setLoadingState(isLoading: boolean): void {
		this.loadingSignal.set(isLoading);
		if (isLoading) {
			this.errorSignal.set(null);
		}
	}

	/**
	 * Handles errors by setting the error signal and rethrowing the error for higher-level handling.
	 * @param error The error thrown from the fetch or other operations.
	 */
	private handleError(error: unknown): never {
		const errorMessage =
			error instanceof Error ? error.message : "Unknown error occurred";
		this.errorSignal.set(errorMessage);
		throw error;
	}

	hasRole(role: UserRole): boolean {
		const user = this.userProfileSignal();
		if (!user?.userRoles) {
			return false;
		}
		return user.userRoles.includes(role);
	}

	logout() {
		this.navigationService.navigateToUrl("/.auth/logout");
		this.setUserProfile(null);
	}

	login() {
		this.navigationService.navigateToUrl(
			"/.auth/login/aad?post_login_redirect_uri=/",
		);
	}

	getUserProfile(): UserProfile | null {
		return this.userProfileSignal();
	}

	private setUserProfile(userProfile: UserProfile | null) {
		this.userProfileSignal.set(userProfile);
	}
}
