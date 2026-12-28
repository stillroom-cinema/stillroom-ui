export interface AuthTokens {
	access_token: string;
	refresh_token: string;
}

export type SignIn = AuthTokens;

export interface SignInPayload {
	identifier: string;
	password: string;
}

export interface RefreshTokenPayload {
	refresh_token: string;
}

export interface AuthMessageResponse {
	message: string;
}

export type UserRole = "USER" | "ADMIN";

export interface User {
	id: string;
	username: string;
	email: string;
	role: UserRole;
	created_at: string;
	updated_at: string;
}
