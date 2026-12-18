import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#D4AF37]/80">
        404
      </p>
      <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[#F4EFE6] sm:text-5xl">
        Sayfa Bulunamadı
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9AA6BE]">
        Aradığınız sayfa taşınmış veya mevcut olmayabilir. Ana çalışma alanına
        dönerek ebced ve mizaç analizine devam edebilirsiniz.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-6 py-2.5 text-sm font-medium text-[#F3D98B] transition hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/20"
      >
        Ana Sayfaya Dön
      </Link>
    </main>
  );
}
