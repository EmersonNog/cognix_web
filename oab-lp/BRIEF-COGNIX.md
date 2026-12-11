# Briefing: LP de pré-lançamento Cognix · OAB (48º Exame, 1ª fase)

The page keeps the Inner AI section structure and layout rhythm we just built, but the brand, copy and content become **Cognix**,
an app for studying for the OAB. Everything here is a fact from the app repo (C:\Users\jeand\cognix), the launch video
or the exam edital. **Do not invent numbers, testimonials, prices or features.** Where a fact is missing, leave a
`<!-- TODO: ... -->` comment and a neutral wording.

## Identity (from the app theme and the launch video)
- Background **#F1F2EE** (off-white), ink **#1B1D1F**, white cards **#FFFFFF**, lines **#E3E4E0**, muted text **#5F6368**.
- Accent **#C6FF00** (neon lime). It is used as a **highlighter behind words**, with ink text on top (class `.hl`, already in styles.css):
  "Vai encarar a <span class=hl>OAB</span>?". It is also the fill of the primary button and the soft radial glow behind phones.
- Dark contrast sections in ink #1B1D1F with off-white text and lime highlight (class `section--dark`), as in the video's
  end frames ("Pare de contar horas. **Conte acertos.**" in lime with glow, and "Baixe grátis agora").
- Fonts: **Archivo Black** for headlines (very heavy, tight tracking, `var(--font-display)`), **Archivo** for UI and body
  (`var(--font)`), **Cinzel** for the serif labels on the subject cover cards (`var(--font-serif)`; the app prints the subject in
  Cinzel uppercase over the painting, e.g. "DIREITO CIVIL", with "313 questões" under it).
- Eyebrows: tiny uppercase, wide tracking, ink: "EXAME DE ORDEM · 1ª FASE".
- Check lists: lime square with rounded corners, ink border and ink check, as in the video ("+2.600 questões reais da OAB").
- Numbers set huge in Archivo Black with a lime highlight block ("MAIS DE" in a small black pill above "2.600").
- Logo: `assets/cognix/icon.png` (lime rounded square with "c_"). Wordmark "cognix" in Archivo Black lowercase next to it.
- Hover/press: buttons step and press (global). No violet. No scroll fade-ins. No emoji. No glassmorphism.

## Assets (all the app's own; use them)
- `assets/cognix/icon.png`, `assets/cognix/icon_foreground.png`
- `assets/cognix/tutors/cog.png`, `assets/cognix/tutors/nix.png`: the voice tutors Cog (professor, "animado e direto") and Nix (professora, "calma e acolhedora").
- `assets/cognix/covers/<subject>.jpg`: classic public-domain paintings used as the app's subject covers:
  direito_administrativo, direito_ambiental, direito_civil, direito_constitucional, direito_do_consumidor, direito_do_trabalho,
  direito_empresarial, direito_internacional, direito_penal, direito_processual_civil, direito_processual_do_trabalho,
  direito_processual_penal, direito_tributario, direitos_humanos, eca, etica_profissional, filosofia_do_direito,
  plus oab.jpg (the OAB area cover, "ORDEM DOS ADVOGADOS DO BRASIL"), questoes.jpg, flashcards.jpg, multiplayer.jpg, pomodoro.jpg, professora.jpg.
- Store icons in `assets/icons/`: app-store.svg, google-play.svg. Social: instagram, tiktok, linkedin (no Cognix handles known → TODO).
- App UI is rebuilt as HTML inside phone frames (white app screens, Archivo, ink text, lime accents, cover cards with Cinzel labels).
  Status bar "9:41". The video's app screens are: onboarding "Para qual prova você vai estudar?" with ENEM / OAB cards
  (OAB selected with a lime check); the OAB area screen with the cover header "ORDEM DOS ADVOGADOS DO BRASIL · 17 matérias · 2655 questões"
  and a 2-column grid "Matérias" of painting cards.

## Facts you may use
**Exam (edital, FGV):** 48º Exame de Ordem, 1ª fase on **10 de janeiro de 2027** (domingo), 13h–18h (Brasília). 80 questões, approval with **40 acertos**.
The edital calls the date "provável". Add a small footnote: "Data prevista no edital da FGV."
**Launch video:** "+2.600 questões reais da OAB" (the app screen shows 2655), "17 matérias do Exame de Ordem", "102 temas, de Ética a Processo Penal",
"75 unidades na trilha própria", "gabarito na hora e dica em cada questão", "plano de estudos do seu jeito",
"2010 a 2026: provas da FGV, ano a ano", "48 provas", "17 anos".
Question counts shown in the app: Direito Civil 313, Direito Administrativo 196, Direito Ambiental 92, Direito Constitucional 334,
Direito Penal 228, Ética 150. Others: no count, so show the subject without a number.
Video lines: "Vai encarar a OAB?", "A OAB não quer saber quantas horas você estudou. Ela quer saber quantas questões você acerta.",
"E se você estiver errando sem perceber?", "Questões da OAB agora no Cognix", "Tudo o que cai na OAB", "Pare de contar horas. Conte acertos.", "Baixe grátis agora".
**App features (pt-BR labels from the app):**
- Trilha: blocks of units, each ending in a 10-question checkpoint; 7+ correct unlocks the next block ("Passou! O próximo bloco da trilha foi liberado.").
- Questões: "Por área e por assunto". Gabarito na hora, dica em cada questão. Results: "Tempo total", "Por questão", "Ver gabarito".
- Professores por voz **Cog e Nix**: you talk like a phone call: "Explicar um tema", "Fazer uma pergunta", "Revisar meus erros"; hints on a question.
- Chat com IA "Pergunte ao Cognix": "Explicar matéria", "Resolver questão", "Revisar para prova", "Tirar dúvida".
- Flashcards "Revise no seu ritmo" (create, "Toque para virar"). Multiplayer "Ao vivo com amigos" (PIN da sala, Ranking). Pomodoro "Foco e pausa" with background sounds.
- Mapa mental per subject: "Conceitos centrais", "Aplicações", "Padrões de questão", "Pontos de revisão".
- Desempenho: "Aproveitamento geral", "Questões resolvidas", "Acertos", "Pontos fortes", "Precisa de reforço" (Bom 70%+, Atenção 50–69%).
- Plano de estudos: "Quantos dias por semana?", "Quanto tempo por dia?", "Melhor horário", "Meta de questões na semana"; tracks "Constância" and "Desempenho".
- Streak / ofensiva on Home; light and dark theme; iOS and Android.
**Offer (from the user, confirmed):** this is the **pré-lançamento**: **R$ 47 for 60 days** of full (Premium) access. Write it as
"R$ 47" + "60 dias de acesso completo" (+ "valor de pré-lançamento"). 60 days from now covers the 10/01 exam, so you may say
"acesso até depois da prova". The user may still fine-tune it ("algo assim"), so keep price and days easy to change: put them in
ONE place per section (data attributes `data-offer-price="47"` `data-offer-days="60"` on the offer elements).
Checkout is NOT ready (the user will connect it to the Cognix API later): every buy button is
`<a class="btn btn-primary" href="#oferta" data-checkout="prelancamento-60d">Garantir por R$ 47</a>` (hero/topbar/sticky go to #oferta;
the button inside #oferta has href="#" plus the same data-checkout and a `<!-- TODO: ligar ao checkout via API Cognix -->`).
The regular plans in the app are Mensal R$ 29,90/mês and Anual R$ 299,00/ano (for comparison: 60 days on the monthly plan = R$ 59,80).
What Premium includes (app copy): "todas as questões, trilhas, análise, plano de estudos", "Professores por voz Nix e Cog: até 2 horas por mês",
"Plano de estudos inteligente", "Relatórios completos de desempenho". The app also has "Testar grátis por 3 dias" (in-app trial).
**Links:** Play Store https://play.google.com/store/apps/details?id=com.cognixhub.app ; App Store: TODO (no id yet).
Termos https://mkt.cognix-hub.com/termos-de-uso ; Privacidade https://mkt.cognix-hub.com/politica-de-privacidade . Domain cognix-hub.com.
**Never:** testimonials, approval rates, user counts, "#1", ratings, partner/customer logos, guarantees of approval, invented question counts.
The Inner's "+1 milhão", "4.9/5", "14 dias de garantia", customer logos, press, SOC 2 all go away.

## Section map (file → new content). Keep each file's id where sensible; keep the layout patterns from the Inner build.
- 00-topbar: slim lime bar "PRÉ-LANÇAMENTO · R$ 47 por 60 dias" + **live countdown** (days/hours/min to 2027-01-10T13:00-03:00).
  Header: logo icon + "cognix" wordmark centred like the Inner; right pill "Garantir por R$ 47" (or "Entrar"-style outline).
- 01-hero: eyebrow "EXAME DE ORDEM · 1ª FASE · 48º EXAME". Arc of tiles → arc of the **subject painting covers** (rounded, white border, tilted, fading).
  Stats with laurels → "+2.600 / questões reais", "17 / matérias", "2010–2026 / provas da FGV". H1 "Vai encarar a <hl>OAB</hl> em janeiro?"
  Lead on hours vs acertos. CTA lime "Garantir por R$ 47". Trust line "Prova em 10/01/2027 · 80 questões · 40 acertos para passar".
  Big mockup: phone (or phone + tablet) with the app's OAB area screen, lime radial glow behind, floating subject cards (Direito Civil 313 questões, Ética 150 questões, Direito Penal 228 questões) as in the video.
- 02-economia → "A OAB não quer saber quantas horas você estudou." Left: a struck list of hour-counting habits (e.g. "8h de videoaula", "PDF de 300 páginas", "resumo colorido"),
  right: dark card "Ela quer saber quantas questões você acerta." with **40 de 80** visual (80 dots, 40 lime). Keep the board/vs composition.
- 03-modelos (carousel) → **"17 matérias do Exame de Ordem"**: same carousel, cards are painting covers with Cinzel label + count where known.
- 04-agente → **Professores Cog e Nix, por voz**: the panel becomes a call screen with cog.png/nix.png; floating notifications: "Revisar meus erros", "Explicar um tema", "Dica na questão".
  4 cards: Explicar um tema / Fazer uma pergunta / Revisar meus erros / Dica em cada questão.
- 05-whatsapp → **"Uma trilha que só avança quando você acerta."** numbered 01–06 list (escolha OAB, plano de estudos, unidades, checkpoint de 10 questões, 7+ libera o bloco, revise erros) with the phone screen changing per item.
- 06-integracoes → **"Estude do jeito que preferir."** floating tiles = training modes with their covers/icons: Questões, Professores, Flashcards, Multiplayer, Pomodoro, Mapa mental, Chat com IA. Command box cycles "Pergunte ao Cognix" chips.
- 07-imagens → **"E se você estiver errando sem perceber?"** Desempenho: Aproveitamento geral, Pontos fortes, Precisa de reforço (bars per subject, bands Bom 70%+/Atenção 50–69%). Mark sample data as illustrative in a comment only (no visible caption).
- 08-videos → **"2010 a 2026: provas da FGV, ano a ano."** Big year number + draggable/animated slider 2010→2026 (as in video), chips "48 provas" "17 anos".
- 09-funcionalidades → **"Tudo o que cai na OAB."** bento + lime-check list: +2.600 questões, 17 matérias, 102 temas, 75 unidades, gabarito na hora e dica, plano de estudos do seu jeito; "E ainda:" Flashcards, Multiplayer, Pomodoro, Mapa mental, Chat com IA, Ofensiva diária, Tema claro/escuro, iOS e Android.
- 10-areas (tabs) → **"Um plano para o seu momento."** tabs: "Primeira vez", "Já reprovei", "Estudo e trabalho", "Reta final" — each shows how the Plano de estudos is set up (dias/semana, tempo/dia, meta de questões) as an app card. Generic, no promises.
- 11-planos → **#oferta**: one big pré-lançamento card "R$ 47 · 60 dias de acesso completo" with Premium items, CTA "Garantir por R$ 47"; side note with regular prices "Mensal R$ 29,90 · Anual R$ 299" for comparison as "depois do lançamento" ONLY as a TODO-flagged option: show them small, labelled "planos regulares no app".
- 12-garantia → "Teste grátis por 3 dias" (app's in-app trial), laurel "3 DIAS".
- 13-prova-social → **dark section** "Pare de contar horas. <lime>Conte acertos.</lime>" big statement, glow, no logos/testimonials.
- 14-comparativo → "Por que treinar com questões em vez de só assistir aula?" table: Cognix vs "Só videoaula/PDF": questões reais da FGV, gabarito na hora, dica em cada questão, trilha com checkpoint, desempenho por matéria, professor por voz. No price row.
- 15-seguranca → **Contagem regressiva** big: "Faltam X dias para a 1ª fase" + what to do per week until 10/01 (4 weeks plan cards). Footnote about the edital.
- 16-cta-faq: dark CTA "Baixe grátis agora" style with store buttons + "Garantir por R$ 47"; contato strip → support TODO; FAQ (8–10, true answers only): when is the exam, how many questions, what is the R$ 47 (TODO wording), works on iPhone/Android, are they real FGV questions, which subjects, are there professors/voice, can I use offline (unknown → skip), cancel/regular plans.
- 17-footer: icon + wordmark, links Termos/Privacidade (real), Play Store, App Store (TODO), "© 2026 Cognix", trademark line "OAB e FGV são marcas de seus titulares; o Cognix não é afiliado." Sticky bar: "Pré-lançamento **R$ 47**" + countdown short + lime button. No WhatsApp float unless a number is provided (remove it).
