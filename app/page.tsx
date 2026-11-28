import { Header } from "../components/header";
import { Introduction } from "../components/introduction";
import { Care } from "../components/care";
import { Questions } from "../components/questions";
import { Label, ContactLink, ChatIcon } from "../components/contact-link";
import { external, profile } from "../lib/profile";
export default function Page() {
  return (
    <>
      <a href="#principal" className="skip">
        Ir para o conteúdo
      </a>
      <Header />
      <main id="principal">
        <Introduction />
        <Care />
        <Questions />
        <section id="contato" className="contact section">
          <div className="wrap">
            <Label>Contato</Label>
            <h2>Vamos conversar sobre o seu primeiro passo?</h2>
            <p>
              Se você deseja conhecer melhor o atendimento ou esclarecer alguma
              dúvida, entre em contato.
            </p>
            <div className="actions">
              <ContactLink>Falar com Miguel no WhatsApp</ContactLink>
              <a className="text-link" href={profile.instagram} {...external}>
                Instagram · {profile.handle}
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <div>
          <strong>
            {profile.name} — Psicólogo | {profile.crp}
          </strong>
          <p>Atendimento online para adultos</p>
          <small>
            © {new Date().getFullYear()} {profile.name}
          </small>
        </div>
        <div className="footer-links">
          <a href={profile.whatsapp} {...external}>
            WhatsApp: {profile.phone}
          </a>
          <a href={profile.instagram} {...external}>
            Instagram: {profile.handle}
          </a>
        </div>
      </footer>
      <a
        className="float"
        href={profile.whatsapp}
        {...external}
        aria-label="Conversar com Miguel no WhatsApp"
      >
        <ChatIcon />
      </a>
    </>
  );
}
