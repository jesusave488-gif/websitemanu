import type { Dictionary } from "@/i18n";
import { site, whatsappLink } from "@/content/site";
import Logo from "./Logo";
import SocialIcon from "./SocialIcon";

/** (05) Contact — un seul bloc, avec un très grand titre — puis la signature et le retour en haut. */
export default function Footer({ dict }: { dict: Dictionary }) {
  const wa = whatsappLink();

  return (
    <footer className="foot dark" id="contact">
      <div className="cta wrap">
        <p className="k"><b>(05)</b><span>{dict.contact.label}</span></p>
        <div>
          <h2>
            {dict.contact.title[0]}
            <span>{dict.contact.title[1]}</span>
          </h2>
          <p className="text">{dict.contact.text}</p>
          <div className="actions">
            <a className="btn fill big" href={wa} target="_blank" rel="noopener noreferrer">
              <span>{dict.contact.whatsappCta}</span>
              <span className="ic" aria-hidden="true">↗</span>
            </a>
            <a className="btn line big" href={`mailto:${site.email}`}>
              <span>{dict.contact.emailCta}</span>
              <span className="ic" aria-hidden="true">✉</span>
            </a>
            <p className="hand" aria-hidden="true">{dict.contact.note}</p>
          </div>
          <p className="info">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span aria-hidden="true"> · </span>
            <a href={wa} target="_blank" rel="noopener noreferrer">{site.whatsapp.display}</a>
            <span aria-hidden="true"> · </span>
            <span>{dict.contact.location}</span>
            {site.social
              .filter((link) => link.url)
              .map((link) => (
                <span key={link.label} className="social">
                  <span aria-hidden="true"> · </span>
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    <SocialIcon name={link.label} />
                    {link.label}
                  </a>
                </span>
              ))}
          </p>
        </div>
      </div>

      <div className="copy wrap">
        <Logo size={88} className="logo" />
        <p>
          © {site.year} {site.name} · <a href="#top">{dict.footer.backToTop}</a>
        </p>
      </div>
    </footer>
  );
}
