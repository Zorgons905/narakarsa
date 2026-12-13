export type AuthMode = "login" | "register";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export type AuthResponse = {
  user: AuthUser;
};

type AuthPayload =
  | { email: string; password: string }
  | { name: string; phoneNumber: string; email: string; password: string };

function isAuthResponse(value: unknown): value is AuthResponse {
  if (!value || typeof value !== "object") return false;
  const res = value as Record<string, unknown>;
  if (!res.user || typeof res.user !== "object") return false;
  const user = res.user as Record<string, unknown>;
  return (
    typeof user.id === "string" &&
    typeof user.name === "string" &&
    typeof user.email === "string"
  );
}

function getApiError(value: unknown): string | undefined {
  if (!value || typeof value !== "object") return undefined;
  const res = value as Record<string, unknown>;
  if (typeof res.error === "string") return res.error;
  if (Array.isArray(res.details)) {
    const messages = res.details.flatMap((d: unknown) =>
      d && typeof d === "object" && "message" in d && typeof d.message === "string" ? [d.message] : []
    );
    if (messages.length > 0) return messages.join(". ");
  }
  return undefined;
}

export async function submitAuth(mode: AuthMode, payload: AuthPayload): Promise<AuthResponse> {
  let response: Response;
  try {
    response = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
  } catch (err) {
    if (err instanceof TypeError) {
      throw new Error("Tidak dapat terhubung ke server. Coba lagi.");
    }
    throw err;
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new Error("Server mengirim respons yang tidak dapat dibaca. Coba lagi nanti.");
  }

  if (!response.ok) {
    throw new Error(getApiError(body) ?? `Permintaan gagal (HTTP ${response.status}). Periksa data dan coba lagi.`);
  }

  if (!isAuthResponse(body)) {
    throw new Error("Respons server tidak sesuai. Periksa konfigurasi API backend.");
  }

  return body;
}