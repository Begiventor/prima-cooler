import { siteConfig } from "@/lib/config";

export default function HomePage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col justify-center px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-brand-blue-dark">
        {siteConfig.brand}
      </h1>
      <p className="mt-4 max-w-xl text-lg text-brand-gray-700">
        Informasi layanan akan ditampilkan di sini.
      </p>
    </main>
  );
}
