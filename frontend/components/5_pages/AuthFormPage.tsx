"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button, Input, Spinner } from "@/components/1_atoms";
import { PasswordInput } from "@/components/2_molecules";
import { AuthPageTemplate } from "@/components/4_templates";
import { submitAuth, type AuthMode, type AuthUser } from "@/services/auth.service";
import { useSession } from "@/components/4_templates/SessionContext";

export default function AuthFormPage({ mode }: { mode: AuthMode }) {
  const isRegister = mode === "register";
  const router = useRouter();
  const { user: sessionUser, isLoading: isSessionLoading, setUser: setSessionUser } = useSession();
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [registeredUser, setRegisteredUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    if (!isRegister && !isSessionLoading && sessionUser) {
      router.replace("/");
    }
  }, [isRegister, isSessionLoading, router, sessionUser]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");

    const payload = isRegister
      ? { name: name.trim(), phoneNumber: phoneNumber.trim(), email: email.trim(), password }
      : { email: email.trim(), password };

    try {
      const data = await submitAuth(mode, payload);
      setPassword("");
      if (isRegister) {
        setRegisteredUser(data.user);
      } else {
        setSessionUser(data.user);
        router.replace("/");
        router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setPending(false);
    }
  }

  const footerContent = !registeredUser && (
    <div className="space-y-2">
      {!isRegister && (
        <p>
          <Link href="/forgot-password" className="font-medium text-[#32634f] hover:underline">
            Lupa password?
          </Link>
        </p>
      )}
      <p>
        {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
        <Link
          href={isRegister ? "/login" : "/register"}
          className="font-semibold text-[#32634f] underline-offset-4 hover:underline"
        >
          {isRegister ? "Masuk" : "Daftar"}
        </Link>
      </p>
    </div>
  );

  return (
    <AuthPageTemplate footer={footerContent}>
      {registeredUser ? (
        <div className="py-8" role="status" aria-live="polite">
          <span className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-[#eaf4e8] text-[#2e7559]">
            <Check size={28} strokeWidth={2.5} />
          </span>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#578269]">
            Pendaftaran berhasil
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#183d35]">
            Akunmu sudah siap.
          </h2>
          <p className="mt-3 leading-6 text-[#718078]">
            Akun berhasil dibuat. Silakan masuk untuk mencoba login.
          </p>
          <p className="mt-5 rounded-xl bg-[#f5f7f4] px-4 py-3 text-sm text-[#40574b]">
            {registeredUser.email}
          </p>

          <Link href="/login" className="mt-7 block">
            <Button className="h-12 w-full rounded-xl bg-[#153f37] hover:bg-[#20564a]">
              Lanjut ke login <ArrowRight size={17} />
            </Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="mb-8">
            <p className="text-sm font-medium text-[#578269]">
              {isRegister ? "Mulai bersama NARAKARSA" : "Selamat datang kembali"}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#183d35] sm:text-[2.1rem]">
              {isRegister ? "Buat akun baru" : "Masuk ke akunmu"}
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#7b8780]">
              {isRegister
                ? "Isi data berikut untuk mencoba proses pendaftaran."
                : "Masukkan email dan password untuk melanjutkan."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <>
                <Input
                  id="name"
                  label="Nama lengkap"
                  type="text"
                  autoComplete="name"
                  placeholder="Contoh: Pandu Arif"
                  value={name}
                  onChange={(e) => { setName(e.target.value); setError(""); }}
                  required
                  maxLength={80}
                />
                <Input
                  id="phoneNumber"
                  label="Nomor telepon"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Contoh: +62 812 3456 7890"
                  value={phoneNumber}
                  onChange={(e) => { setPhoneNumber(e.target.value); setError(""); }}
                  required
                  maxLength={20}
                />
              </>
            )}

            <Input
              id="email"
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(""); }}
              required
              maxLength={254}
            />

            <PasswordInput
              id="password"
              autoComplete={isRegister ? "new-password" : "current-password"}
              placeholder={isRegister ? "Minimal 8 karakter" : "Masukkan password"}
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              required
              minLength={isRegister ? 8 : 1}
              helperText={
                isRegister
                  ? "Gunakan 8–72 byte. Password tidak pernah dikirim kembali oleh server."
                  : undefined
              }
            />

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-danger/30 bg-danger-container/60 px-4 py-3 text-sm text-danger"
              >
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={pending}
              className="h-12 w-full rounded-xl bg-[#153f37] font-semibold hover:bg-[#20564a]"
            >
              {pending ? (
                <>
                  <Spinner className="border-white border-t-transparent" />
                  Memproses...
                </>
              ) : (
                <>
                  {isRegister ? "Daftar sekarang" : "Masuk"}
                  <ArrowRight size={17} />
                </>
              )}
            </Button>
          </form>
        </>
      )}
    </AuthPageTemplate>
  );
}