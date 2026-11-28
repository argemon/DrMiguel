# Dr. Miguel Americo

Landing page do psicólogo **Dr. Miguel Americo — CRP 14/10288**, voltada à apresentação do atendimento online para adultos, da Terapia Cognitivo-Comportamental (TCC) e das práticas baseadas em evidências. O contato e a consulta de disponibilidade acontecem pelo WhatsApp.

## Tecnologias

- Next.js 16 com App Router e React 19.
- TypeScript e Tailwind CSS 4.
- Radix UI para perguntas frequentes e Lucide React para ícones.
- Fontes Inter e Lora instaladas localmente via Fontsource.
- Fotografias locais renderizadas com `next/image`.

## Executar localmente

Pré-requisitos: **Node.js 20.9 ou superior**, npm e Git. Prefira uma versão LTS do Node.js compatível com esse requisito.

```bash
git clone https://github.com/argemon/DrMiguel.git
cd DrMiguel
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). Se a porta estiver ocupada, consulte a URL indicada pelo terminal.

O projeto atual não exige arquivo `.env`, chaves de API, banco de dados ou autenticação. A instalação inicial das dependências exige acesso à internet.

### Comandos

| Comando | Finalidade |
| --- | --- |
| `npm ci` | Instala as versões registradas no `package-lock.json`. |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Gera a versão de produção e verifica os tipos durante o build. |
| `npm start` | Serve o build de produção, que deve ter sido gerado antes. |

Para conferir a versão de produção localmente:

```bash
npm run build
npm start
```

Não há scripts de lint ou testes automatizados configurados no momento.

## Estrutura

```text
app/
  globals.css              Estilos, cores, tipografia e responsividade
  layout.tsx               Metadados SEO, fontes e idioma pt-BR
  page.tsx                 Composição da página, contato e rodapé
components/
  header.tsx               Cabeçalho e menu mobile
  introduction.tsx         Abertura e apresentação do profissional
  care.tsx                 Abordagem e etapas do atendimento
  questions.tsx            Perguntas frequentes
  contact-link.tsx          Botão de contato e elementos compartilhados
lib/
  profile.ts               Nome, CRP, contatos e fotos utilizadas
public/images/profissionais/
                           Acervo de 20 fotografias profissionais
docs/
  prompt-v0.md             Briefing e prompt de referência para o v0
  fotos-profissionais.json  Inventário das fotografias
next.config.ts             Configuração do Next.js e cabeçalhos HTTP
```

## Atualizar conteúdo e identidade

### Dados profissionais e contatos

Edite `lib/profile.ts` para alterar nome, registro, telefone, Instagram e imagens principais.

- Registro atual: **CRP 14/10288**. Ao alterá-lo, mantenha os campos `crp` e `registration` consistentes.
- WhatsApp: **+55 (67) 99882-7598**. O campo `phone` controla a exibição; `whatsapp` contém o destino e a mensagem pré-preenchida. Atualize ambos quando necessário.
- Instagram: [@psimiguelamerico](https://www.instagram.com/psimiguelamerico/). Mantenha `handle` e `instagram` consistentes.

Título e descrição SEO estão em `app/layout.tsx` e precisam ser atualizados separadamente quando os dados profissionais mudarem. Os textos das seções ficam nos componentes correspondentes; contato e rodapé estão em `app/page.tsx`.

### Fotografias

As duas imagens utilizadas atualmente são:

| Seção | Arquivo |
| --- | --- |
| Abertura | `IMG_9997-Editar.jpg` |
| Sobre | `IMG_9968-Editar.jpg` |

Para trocar uma foto, adicione o arquivo em `public/images/profissionais/` e atualize `hero` ou `about` em `lib/profile.ts`. O caminho público começa em `/images/profissionais/`, sem o prefixo `public`.

Atualize também o texto alternativo em `components/introduction.tsx` para descrever a nova imagem e revise o recorte nas regras de imagem em `app/globals.css`. Preserve a capitalização dos nomes dos arquivos, especialmente em servidores Linux.

O acervo contém outras opções de fotografia; somente as imagens referenciadas pela página são exibidas. O inventário em `docs/fotos-profissionais.json` é uma referência e não controla a renderização do site.

### Cores e fontes

As variáveis de identidade estão no início de `app/globals.css`: `--paper`, `--ink`, `--text`, `--soft`, `--sand` e `--line`. As fontes são importadas em `app/layout.tsx` e associadas às variáveis `--serif` e `--sans` no CSS.

## Publicação

O projeto pode ser importado na Vercel usando este repositório, selecionando o framework **Next.js**, a raiz do repositório como diretório do projeto e o comando `npm run build`. A versão atual não exige variáveis de ambiente.

Em outro provedor com suporte a Node.js, instale as dependências com `npm ci`, execute `npm run build` e inicie com `npm start`. A hospedagem precisa oferecer suporte ao runtime do Next.js; o projeto não está configurado para exportação estática ou GitHub Pages.

## Verificação antes de publicar

- Execute `npm run build` e confira a página com `npm start`.
- Revise o layout em telas de 360px, 768px e 1440px, incluindo os recortes das fotos e o botão flutuante.
- Teste menu mobile, navegação por âncoras e abertura e fechamento das perguntas frequentes.
- Confira navegação por teclado, foco visível e comportamento com redução de movimento.
- Teste os links de WhatsApp e Instagram e confirme telefone, nome e CRP.
- Revise textos e metadados para manter as informações profissionais corretas.

## Documentação de referência

- [Prompt e direção visual para o v0](docs/prompt-v0.md).
- [Inventário de fotografias](docs/fotos-profissionais.json).
- [Repositório no GitHub](https://github.com/argemon/DrMiguel).

Os arquivos em `docs/` descrevem o briefing; o comportamento implementado é definido pelo código da aplicação.

## Licença e imagens

O repositório não contém um arquivo de licença. As fotografias e a identidade profissional não devem ser tratadas como material de livre reutilização.
