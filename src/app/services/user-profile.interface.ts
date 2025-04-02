import type { UserRole } from "../types/user-role.type";

export interface UserProfile {
	identityProvider: string;
	userId: string;
	userDetails: string; // email address
	userRoles: Array<UserRole>;
}
