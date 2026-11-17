import Navbar from "../../components/home/Navbar";
import Hero from "../../components/home/hero/hero";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "../../i18n/routing";
/// landing page///



export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <>

      <Navbar />

      <main>
        <Hero locale={locale} />
      </main>

    </>
  );
}
