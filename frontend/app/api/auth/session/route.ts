import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME } from "@/lib/session-cookie";

function getApiBaseUrl() {
  return (
    process.env.NARAKARSA_API_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    "http://localhost:4000"
  )
    .trim()
    .replace(/\/+$/, "");
}

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) {
    return NextResponse.json({ error: "Belum login." }, { status: 401 });
  }

  let apiResponse: Response;
  try {
    apiResponse = await fetch(`${getApiBaseUrl()}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
  } catch (error) {
    console.error("Unable to verify the current user session.", error);
    return NextResponse.json(
      { error: "Sesi belum dapat diverifikasi. Coba lagi setelah server aktif." },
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

  if (apiResponse.status === 401) {
    cookieStore.delete(SESSION_COOKIE_NAME);
  }

  return NextResponse.json(responseBody, {
    status: apiResponse.status,
    headers: { "Cache-Control": "no-store" },
  });
}
