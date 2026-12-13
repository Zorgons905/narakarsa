import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  SESSION_DURATION_SECONDS,
} from "@/lib/session-cookie";

interface ApiUser {
  id: string;
  name: string;
  email: string;
}

interface ApiAuthResponse {
  user: ApiUser;
  token: string;
}

function isApiAuthResponse(value: unknown): value is ApiAuthResponse {
  if (!value || typeof value !== "object") return false;
  const response = value as Record<string, unknown>;
  if (!response.user || typeof response.user !== "object") return false;
  const user = response.user as Record<string, unknown>;
  return (
    typeof user.id === "string" &&
    typeof user.name === "string" &&
    typeof user.email === "string" &&
    typeof response.token === "string" &&
    response.token.length > 0
  );
}

function getApiBaseUrl() {
  return (
    process.env.NARAKARSA_API_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    "http://localhost:4000"
  )
    .trim()
    .replace(/\/+$/, "");
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ mode: string }> },
) {
  const { mode } = await params;
  if (mode !== "login" && mode !== "register") {
    return NextResponse.json({ error: "Jenis autentikasi tidak dikenal." }, { status: 404 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Data permintaan tidak valid." }, { status: 400 });
  }

  let apiResponse: Response;
  try {
    apiResponse = await fetch(`${getApiBaseUrl()}/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
  } catch (error) {
    console.error("Unable to reach the authentication backend.", error);
    return NextResponse.json(
      { error: "Tidak dapat terhubung ke server. Pastikan backend sedang berjalan." },
      { status: 503 },
    );
  }

  let responseBody: unknown;
  try {
    responseBody = await apiResponse.json();
  } catch {
    return NextResponse.json(
      { error: "Server autentikasi mengirim respons yang tidak dapat dibaca." },
      { status: 502 },
    );
  }

  if (!apiResponse.ok) {
    return NextResponse.json(responseBody, { status: apiResponse.status });
  }

  if (!isApiAuthResponse(responseBody)) {
    return NextResponse.json(
      { error: "Respons server autentikasi tidak sesuai." },
      { status: 502 },
    );
  }

  if (mode === "login") {
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, responseBody.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_DURATION_SECONDS,
    });
  }

  return NextResponse.json(
    { user: responseBody.user },
    {
      status: apiResponse.status,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
