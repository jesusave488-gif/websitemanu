import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { realisations } from "@/content/realisations";
import { serviceIds, serviceNumber, type ServiceId } from "@/content/services";
import { site } from "@/content/site";
import Hero from "@/components/Hero";
import ClientLogos from "@/components/ClientLogos";
import Realisations from "@/components/Realisations";
import Services from "@/components/Services";
import Method from "@/components/Method";
import About from "@/components/About";

/** Vignette de projet montrée dans le service ouvert (aucune pour le motion design : pas encore de projet). */
const serviceThumb: Partial<Record<ServiceId, string>> = {
  web: "rdv-the-app",
  brand: "zeyhii",
  documents: "amd",
  dataviz: "idri",
};

// Ordre : Accueil → logos clients → (01) Réalisations → (02) Services → (03) Méthode → (04) À propos → (05) Contact (dans le footer).
export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  const thumbOf = (id: ServiceId) => {
    const project = realisations.find((r) => r.slug === serviceThumb[id]);
    return project ? { src: project.cover, name: project.name } : undefined;
  };

  return (
    <>
      <Hero dict={dict.hero} portrait={site.portrait} />
      <ClientLogos label={dict.realisations.clients} clients={site.clients} />
      <Realisations items={realisations} locale={lang} dict={dict.realisations} />
      <Services
        dict={dict.services}
        exampleAlt={dict.realisations.exampleAlt}
        items={serviceIds.map((id) => ({ id, number: serviceNumber(id), thumb: thumbOf(id) }))}
      />
      <Method dict={dict.method} />
      <About dict={dict.about} locale={lang} />
    </>
  );
}
