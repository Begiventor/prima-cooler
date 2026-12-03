import Link from "next/link";
import { siteConfig } from "@/lib/config";

export default function HomePage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col justify-center px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-brand-blue-dark">
        {siteConfig.brand}
      </h1>
      <p className="mt-4 max-w-xl text-lg text-brand-gray-700">
        Informasi layanan perbaikan chiller, showcase, dan cold display untuk
        kebutuhan usaha.
      </p>
      <Link className="button button--primary mt-6 w-fit" href="/chiller">
        Lihat layanan service chiller
      </Link>
    </main>
  );
}
