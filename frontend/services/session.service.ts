import type { AuthUser } from "./auth.service";

function isAuthUser(value: unknown): value is AuthUser {
  if (!value || typeof value !== "object") return false;
  const user = value as Record<string, unknown>;
  return (
    typeof user.id === "string" &&
    typeof user.name === "string" &&
    typeof user.email === "string"
  );
}

function getErrorMessage(value: unknown) {
  if (value && typeof value === "object" && "error" in value) {
    const { error } = value;
    if (typeof error === "string") return error;
  }
  return "Tidak dapat memverifikasi sesi login.";
}

export async function getCurrentSession(): Promise<AuthUser | null> {
  let response: Response;
  try {
    response = await fetch("/api/auth/session", { cache: "no-store" });
  } catch (error) {
    throw new Error("Tidak dapat menghubungi server untuk memeriksa sesi.", {
      cause: error,
    });
  }

  if (response.status === 401) return null;

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new Error("Respons pemeriksaan sesi tidak dapat dibaca.");
  }

  if (!response.ok) throw new Error(getErrorMessage(body));
  if (!body || typeof body !== "object" || !("user" in body) || !isAuthUser(body.user)) {
    throw new Error("Data sesi yang diterima tidak sesuai.");
  }

  return body.user;
}

export async function endCurrentSession(): Promise<void> {
  let response: Response;
  try {
    response = await fetch("/api/auth/logout", {
      method: "POST",
      cache: "no-store",
    });
  } catch (error) {
    throw new Error("Tidak dapat menghubungi server untuk keluar.", { cause: error });
  }

  if (!response.ok) {
    throw new Error(`Keluar gagal (HTTP ${response.status}). Coba lagi.`);
  }
}
