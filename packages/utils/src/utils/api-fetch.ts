"use server";
import { cookies } from "next/headers";

export interface ApiError {
	status: string;
	error: string;
}

type Method = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

export type ApiResponse<T> =
	| { ok: true; data: T }
	| { ok: false; error: ApiError; status?: number };

export default async function apiFetch<T>(
	method: Method,
	endpoint: string,
	body?: unknown,
	accessTokenOverride?: string,
): Promise<ApiResponse<T>> {
	const cookie = (await cookies()).get("access_token");
	const accessToken = accessTokenOverride ?? cookie?.value;
	const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
	const url = `${BASE_URL}${endpoint}`;

	const res = await fetch(url, {
		method,
		headers: {
			...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
			...(method !== "GET" ? { "Content-Type": "application/json" } : {}),
		},
		body: method !== "GET" ? JSON.stringify(body) : undefined,
	});

	if (!res.ok) {
		const errorData: ApiError = await res.json().catch(() => ({
			status: "Error",
			error: res.statusText || "Request failed",
		}));
		return { ok: false, error: errorData, status: res.status };
	}

	if (res.status === 204 || res.status === 205) {
		return { ok: true, data: undefined as T };
	}

	const text = await res.text();
	if (!text) {
		return { ok: true, data: undefined as T };
	}

	const data: T = JSON.parse(text);
	return { ok: true, data };
}
