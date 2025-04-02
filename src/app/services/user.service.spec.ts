import { TestBed } from "@angular/core/testing";
import { NavigationService } from "./navigation.service";
import type { UserProfile } from "./user-profile.interface";
import { UserService } from "./user.service";

describe("UserService", () => {
	let service: UserService;
	let fetchSpy: jasmine.Spy;
	let mockNavigationService: jasmine.SpyObj<NavigationService>;

	beforeEach(() => {
		mockNavigationService = jasmine.createSpyObj("NavigationService", [
			"navigateToUrl",
		]);

		TestBed.configureTestingModule({
			providers: [
				UserService,
				{ provide: NavigationService, useValue: mockNavigationService },
			],
		});

		service = TestBed.inject(UserService);
		fetchSpy = spyOn(window, "fetch");
	});

	it("should be created", () => {
		expect(service).toBeTruthy();
	});

	describe("isAuthenticated", () => {
		it("should return false when user profile is null", () => {
			// Act
			const result = service.isAuthenticated();

			// Assert
			expect(result).toBe(false);
		});

		it("should return true when user profile exists", () => {
			// Arrange
			const mockUserProfile: UserProfile = {
				identityProvider: "aad",
				userId: "user123",
				userDetails: "user@example.com",
				userRoles: ["admin"],
			};
			service["setUserProfile"](mockUserProfile);

			// Act
			const result = service.isAuthenticated();

			// Assert
			expect(result).toBe(true);
		});
	});

	describe("hasRole", () => {
		it("should return false when user profile is null", () => {
			const result = service.hasRole("admin");
			expect(result).toBe(false);
		});

		it("should return true when user has the specified role", () => {
			// Arrange
			const mockUserProfile: UserProfile = {
				identityProvider: "aad",
				userId: "user123",
				userDetails: "user@example.com",
				userRoles: ["admin"],
			};
			service["setUserProfile"](mockUserProfile);

			// Act
			const result = service.hasRole("admin");

			// Assert
			expect(result).toBe(true);
		});

		it("should return false when user does not have the specified role", () => {
			// Arrange
			const mockUserProfile: UserProfile = {
				identityProvider: "aad",
				userId: "user123",
				userDetails: "user@example.com",
				userRoles: ["admin"],
			};
			service["setUserProfile"](mockUserProfile);

			// Act
			const result = service.hasRole("premium");

			// Assert
			expect(result).toBe(false);
		});
	});

	describe("loadCurrentUserProfile", () => {
		let abortSignal: AbortSignal;

		beforeEach(() => {
			abortSignal = new AbortController().signal;
		});

		it("should fetch and set the user profile", async () => {
			// Arrange
			const mockResponse = {
				clientPrincipal: {
					identityProvider: "aad",
					userId: "user123",
					userDetails: "user@example.com",
					userRoles: ["admin"],
				} as UserProfile,
			};
			fetchSpy.and.resolveTo({
				ok: true,
				json: () => Promise.resolve(mockResponse),
			} as Response);

			// Act
			await service.loadCurrentUserProfile(abortSignal);

			// Assert
			expect(fetchSpy).toHaveBeenCalledWith("/.auth/me", {
				cache: "no-cache",
				signal: abortSignal,
			});
			expect(service.userProfile()).toEqual(mockResponse.clientPrincipal);
			expect(service.error()).toBeNull();
		});

		it("should set error when fetch fails", async () => {
			// Arrange
			const mockError = new Error("Network error");
			fetchSpy.and.rejectWith(mockError);

			// Act
			let caughtError: Error | null = null;
			try {
				await service.loadCurrentUserProfile(abortSignal);
			} catch (error) {
				caughtError = error as Error;
			}

			// Assert
			expect(fetchSpy).toHaveBeenCalledWith("/.auth/me", {
				cache: "no-cache",
				signal: abortSignal,
			});
			expect(service.error()).toBe("Network error");
			expect(caughtError).toBe(mockError);
		});

		it("should set error when response is not ok", async () => {
			// Arrange
			fetchSpy.and.resolveTo({
				ok: false,
				status: 401,
				json: () => Promise.resolve({}),
			} as Response);

			// Act
			let caughtError: Error | null = null;
			try {
				await service.loadCurrentUserProfile(abortSignal);
			} catch (error) {
				caughtError = error as Error;
			}

			// Assert
			expect(fetchSpy).toHaveBeenCalledWith("/.auth/me", {
				cache: "no-cache",
				signal: abortSignal,
			});
			expect(service.error()).toBe("HTTP error: 401");
			expect(caughtError).toBeDefined();
		});
	});

	describe("login", () => {
		it("should navigate to the login page", () => {
			service.login();

			expect(mockNavigationService.navigateToUrl).toHaveBeenCalledWith(
				"/.auth/login/aad?post_login_redirect_uri=/",
			);
		});
	});

	describe("logout", () => {
		it("should navigate to the logout page and clear user profile", () => {
			// Arrange
			const mockUserProfile: UserProfile = {
				identityProvider: "aad",
				userId: "user123",
				userDetails: "user@example.com",
				userRoles: ["admin"],
			};
			service["setUserProfile"](mockUserProfile);

			// Act
			service.logout();

			// Assert
			expect(mockNavigationService.navigateToUrl).toHaveBeenCalledWith(
				"/.auth/logout",
			);
			expect(service.userProfile()).toBeNull();
		});
	});

	describe("getUserProfile", () => {
		it("should return the current user profile", () => {
			// Arrange
			const mockUserProfile: UserProfile = {
				identityProvider: "aad",
				userId: "user123",
				userDetails: "user@example.com",
				userRoles: ["admin"],
			};
			service["setUserProfile"](mockUserProfile);

			// Act
			const result = service.getUserProfile();

			// Assert
			expect(result).toEqual(mockUserProfile);
		});

		it("should return null when there is no user profile", () => {
			// Arrange
			service["setUserProfile"](null);

			// Act
			const result = service.getUserProfile();

			// Assert
			expect(result).toBeNull();
		});
	});
});
