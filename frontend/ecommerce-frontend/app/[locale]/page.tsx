import Navbar from "../../components/home/Navbar";
import Hero from "../../components/home/hero/hero";
import About from "../../components/home/about/about";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";

import { routing } from "../../i18n/routing";

/// landing page///



export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }


  return (
    <>

      <Navbar />

      <main className="landing">
        <Hero locale={locale} />
        <About locale={locale} />
      </main>

    </>
  );
}
