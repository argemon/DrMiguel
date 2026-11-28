import Image from "next/image";
import { ArrowDownRight, Monitor, UserRound } from "lucide-react";
import { profile } from "../lib/profile";
import { ContactLink, Label } from "./contact-link";
export function Introduction() {
  return (
    <>
      <section className="hero wrap" id="inicio">
        <div>
          <Label>Psicoterapia online para adultos</Label>
          <h1>
            Um espaço para compreender o que você sente e construir{" "}
            <em>novos caminhos.</em>
          </h1>
          <p className="lead">
            Psicoterapia com Dr. Miguel Americo, especialista em Terapia
            Cognitivo-Comportamental e práticas baseadas em evidências. Um
            cuidado que une escuta, conhecimento científico e atenção à sua
            história.
          </p>
          <p className="credential">{profile.registration}</p>
          <div className="actions">
            <ContactLink>Conversar sobre o atendimento</ContactLink>
            <a className="text-link" href="#abordagem">
              Conheça minha abordagem <ArrowDownRight size={16} />
            </a>
          </div>
          <div className="facts flex items-center gap-3">
            <Monitor size={16} /> Atendimento online <span>·</span>
            <UserRound size={16} /> Público adulto
          </div>
        </div>
        <figure className="hero-figure">
          <div className="portrait">
            <Image
              src={profile.hero}
              alt="Miguel Americo de camisa branca, sorrindo e apoiado em uma cadeira."
              fill
              sizes="(max-width: 740px) 90vw, 460px"
              priority
            />
          </div>
          <figcaption>
            <span>Dr. Miguel Americo</span>
            <i />
            Retrato 01 / 02
          </figcaption>
        </figure>
      </section>
      <section id="sobre" className="about">
        <div className="wrap about-grid">
          <div className="about-portrait">
            <Image
              src={profile.about}
              alt="Miguel Americo em pé, de camisa azul, olhando à distância."
              fill
              sizes="(max-width: 740px) 90vw, 440px"
            />
          </div>
          <div>
            <Label>Sobre o psicólogo</Label>
            <h2>Conheça Miguel Americo</h2>
            <p className="credential">{profile.registration}</p>
            <p>
              Sou psicólogo, especialista em Terapia Cognitivo-Comportamental e
              práticas baseadas em evidências. Meu trabalho parte da escuta da
              sua história e da compreensão do que faz sentido para você.
            </p>
            <p>
              A proposta é construir um processo terapêutico em colaboração, com
              espaço para compreender dificuldades, estabelecer objetivos e
              acompanhar o percurso.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
