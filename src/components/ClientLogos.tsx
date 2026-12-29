import Image from "next/image";

type Client = { name: string; src: string; width: number; height: number };

/**
 * « Ils m'ont fait confiance » : le texte reste fixe à gauche, les logos défilent en boucle à droite
 * (fondu sur les bords). La 2e série, identique, sert seulement à boucler sans saut : masquée aux lecteurs d'écran.
 */
export default function ClientLogos({ label, clients }: { label: string; clients: Client[] }) {
  const row = (hidden: boolean) => (
    <ul className="logo-row" aria-hidden={hidden || undefined}>
      {clients.map((c) => (
        <li key={c.name}>
          <Image src={c.src} alt={hidden ? "" : c.name} width={c.width} height={c.height} sizes="120px" />
        </li>
      ))}
    </ul>
  );

  return (
    <section className="clients-band" aria-label={label}>
      <div className="wrap clients-inner">
        <p className="k">{label}</p>
        <div className="marquee">
          <div className="track">
            {row(false)}
            {row(true)}
          </div>
        </div>
      </div>
    </section>
  );
}
