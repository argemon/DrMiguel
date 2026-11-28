import { ContactLink, Label } from "./contact-link";
const steps = [
  [
    "Entre em contato",
    "Envie uma mensagem pelo WhatsApp para tirar dúvidas e consultar a disponibilidade.",
  ],
  [
    "Combine os detalhes",
    "Converse sobre horários, valores e orientações para o atendimento online.",
  ],
  [
    "Reserve seu espaço",
    "Para o encontro, escolha um ambiente reservado, com conexão estável e um dispositivo com câmera e áudio.",
  ],
];
export function Care() {
  return (
    <>
      <section id="abordagem" className="approach section">
        <div className="wrap split">
          <div>
            <Label>Abordagem</Label>
            <h2>Ciência e escuta no mesmo cuidado.</h2>
          </div>
          <div>
            {[
              [
                "Terapia Cognitivo-Comportamental",
                "Na TCC, o processo terapêutico explora as relações entre pensamentos, emoções e comportamentos, considerando as situações vividas e os objetivos de cada pessoa.",
              ],
              [
                "Práticas baseadas em evidências",
                "O cuidado considera o conhecimento científico disponível, a experiência clínica e as características, preferências e contexto de cada pessoa.",
              ],
            ].map(([t, p]) => (
              <article key={t}>
                <h3>{t}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section wrap steps" id="atendimento">
        <Label>Atendimento</Label>
        <h2>Como começar o atendimento online</h2>
        <ol>
          {steps.map(([t, p], i) => (
            <li key={t}>
              <span>0{i + 1}</span>
              <h3>{t}</h3>
              <p>{p}</p>
            </li>
          ))}
        </ol>
        <div className="step-contact">
          <p>Quer entender se esse atendimento faz sentido para você?</p>
          <ContactLink>Tirar dúvidas pelo WhatsApp</ContactLink>
        </div>
      </section>
    </>
  );
}
