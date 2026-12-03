import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-brand-blue-dark">
        Halaman tidak ditemukan
      </h1>
      <Link
        className="mt-6 min-h-11 w-fit text-brand-blue underline underline-offset-4"
        href="/"
      >
        Kembali ke beranda
      </Link>
    </main>
  );
}
