import { Label } from "./contact-link";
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
            <Label>Benefícios da abordagem</Label>
            <h2>Compreender, experimentar e transformar.</h2>
          </div>
          <div>
            {[
              [
                "Mais clareza sobre o que você sente",
                "Entender a relação entre pensamentos, emoções e comportamentos pode ajudar a reconhecer padrões e perceber novas formas de lidar com situações difíceis.",
              ],
              [
                "Recursos para o dia a dia",
                "Ao longo das sessões, você pode desenvolver estratégias para enfrentar dificuldades e fazer escolhas com mais autonomia, levando o aprendizado para além da terapia.",
              ],
              [
                "Um processo com direção",
                "Objetivos definidos em conjunto e o acompanhamento do percurso ajudam a ajustar o cuidado às suas necessidades, com práticas orientadas por evidências científicas.",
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
      </section>
    </>
  );
}
