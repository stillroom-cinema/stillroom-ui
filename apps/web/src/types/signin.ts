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

export interface User {
	id: string;
	username: string;
	email: string;
	created_at: string;
	updated_at: string;
}
