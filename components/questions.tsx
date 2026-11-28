"use client";
import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { Label } from "./contact-link";
const questions = [
  [
    "O atendimento é online?",
    "Sim. O atendimento divulgado nesta página é realizado online e voltado ao público adulto.",
  ],
  [
    "Como faço para agendar?",
    "Entre em contato pelo WhatsApp para consultar a disponibilidade e combinar os detalhes.",
  ],
  [
    "Preciso saber o que dizer na primeira sessão?",
    "Você pode começar pelo que motivou sua busca. Não é necessário chegar com tudo organizado ou com uma explicação pronta.",
  ],
  [
    "Onde consulto os valores e horários?",
    "As informações sobre valores e horários são fornecidas pelo WhatsApp.",
  ],
];
export function Questions() {
  return (
    <section id="duvidas" className="section wrap split">
      <div>
        <Label>Dúvidas</Label>
        <h2>Perguntas frequentes</h2>
      </div>
      <Accordion.Root type="single" collapsible>
        {questions.map(([q, a]) => (
          <Accordion.Item className="faq-item" key={q} value={q}>
            <Accordion.Header>
              <Accordion.Trigger>
                {q}
                <Plus aria-hidden="true" size={20} />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content>
              <p>{a}</p>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}
