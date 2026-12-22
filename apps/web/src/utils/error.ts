export function isTokenError(error: unknown): boolean {
	if (!error || typeof error !== "object") return false;
	const err = error as Record<string, unknown>;
	const errorMsg = typeof err.error === "string" ? err.error : "";
	return (
		(err.status === "Error" && errorMsg.includes("invalid or expired token")) ||
		errorMsg.includes("authorization header is required")
	);
}
