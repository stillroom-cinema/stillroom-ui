"use server";
import { cookies } from "next/headers";
import { API_BASE_URL } from "@/constants/api-routes";
import type { ApiError } from "@/types/error";

type Method = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

export type ApiResponse<T> =
	| { ok: true; data: T }
	| { ok: false; error: ApiError; status?: number };

export default async function apiFetch<T>(
	method: Method,
	endpoint: string,
	body?: unknown,
): Promise<ApiResponse<T>> {
	const cookie = (await cookies()).get("access_token");
	const accessToken = cookie?.value;
	const BASE_URL = API_BASE_URL;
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
