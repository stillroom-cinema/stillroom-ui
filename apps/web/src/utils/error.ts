export function isTokenError(error: unknown): boolean {
	if (!error || typeof error !== "object") return false;
	const err = error as Record<string, unknown>;
	const errorMsg = typeof err.error === "string" ? err.error : "";
	return (
		(err.status === "Error" && errorMsg.includes("invalid or expired token")) ||
		errorMsg.includes("authorization header is required")
	);
}

export function getErrorMessage(error: unknown, fallback: string): string {
	if (error instanceof Error) return error.message;
	if (typeof error === "object" && error !== null && "error" in error) {
		const message = (error as { error?: unknown }).error;
		if (typeof message === "string" && message.length > 0) return message;
	}
	return fallback;
}
