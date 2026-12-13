import Link from "next/link";
import { ReactNode } from "react";
import { CalendarDays, Check, LockKeyhole, Sparkles } from "lucide-react";

interface AuthPageTemplateProps {
  children: ReactNode; // Body utama (form / status sukses)
  footer?: ReactNode;  // Footer di bawah body (link pindah halaman / forgot password)
}

export function AuthPageTemplate({ children, footer }: AuthPageTemplateProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f3f5f0] px-4 py-8 sm:px-6 lg:px-10">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_100px_-40px_rgba(19,60,53,0.35)] lg:min-h-[690px] lg:grid-cols-[0.94fr_1.06fr]">
        {/* Panel Kiri (Desktop) */}
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#153f37] p-10 text-white lg:flex xl:p-14">
          <div className="absolute -right-32 -top-32 size-96 rounded-full border border-white/10" />
          <div className="absolute -right-16 -top-16 size-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-36 -left-28 size-80 rounded-full bg-[#9bc5a1]/10 blur-2xl" />

          <Link href="/" className="relative flex w-fit items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-[#e6b987] text-[#153f37]">
              <CalendarDays size={22} strokeWidth={2.2} />
            </span>
            <span className="text-xl font-semibold tracking-tight">NARAKARSA</span>
          </Link>

          <div className="relative max-w-md">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-[#d9ead9]">
              <Sparkles size={14} />
              Satu tempat untuk semua acara
            </span>
            <h1 className="text-4xl font-semibold leading-[1.13] tracking-tight xl:text-5xl">
              Acara hebat dimulai dari{" "}
              <span className="font-serif italic text-[#e6b987]">rencana</span>{" "}
              yang tepat.
            </h1>
            <p className="mt-5 max-w-sm text-base leading-7 text-white/65">
              Kelola acara, peserta, dan momen penting dengan lebih mudah bersama NARAKARSA.
            </p>
          </div>

          <div className="relative rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#e6b987]/15 text-[#e6b987]">
                <LockKeyhole size={19} />
              </span>
              <div>
                <p className="text-sm font-medium">Akses yang aman</p>
                <p className="mt-0.5 text-xs text-white/55">
                  Autentikasi akun melalui server NARAKARSA
                </p>
              </div>
              <Check className="ml-auto text-[#b8d7af]" size={19} />
            </div>
          </div>
        </aside>

        {/* Panel Kanan (Body + Footer) */}
        <section className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-14 xl:px-20">
          <div className="mx-auto w-full max-w-md">
            {/* Logo Mobile */}
            <Link href="/" className="mb-10 inline-flex items-center gap-2 lg:hidden">
              <span className="flex size-9 items-center justify-center rounded-xl bg-[#153f37] text-[#e6b987]">
                <CalendarDays size={19} />
              </span>
              <span className="text-lg font-semibold tracking-tight text-[#183d35]">
                NARAKARSA
              </span>
            </Link>

            {/* Body */}
            <div>{children}</div>

            {/* Footer */}
            {footer && (
              <footer className="mt-7 text-center text-sm text-[#7b8780]">
                {footer}
              </footer>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}