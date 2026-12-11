# Backend seguro do Professor Noah 2.0

Cloudflare Worker do tutor contextual do Bibliolingo. Gemini é o provedor principal e Groq é a contingência. Nenhuma chave chega ao navegador.

## Arquitetura

Fluxo:

1. a PWA cria uma sessão anônima curta em `POST /v1/session`;
2. o token é vinculado, no KV, ao identificador aleatório da instalação por duas horas;
3. `POST /v1/tutor` valida token, origem, tamanho, enums e contexto;
4. referências bíblicas são normalizadas e recuperadas da Bíblia Livre (2018, CC BY 3.0 BR);
5. Gemini responde como provedor principal;
6. somente timeout, limite, indisponibilidade ou erro 5xx permitem retentativa/fallback;
7. Groq assume como contingência e fica associado à sessão para evitar alternância indiscriminada;
8. a resposta passa pela validação canônica já existente.

O Worker não armazena conversas. O histórico enviado fica limitado aos oito últimos turnos da sessão. A memória pedagógica é um resumo de tentativas e revisões, sem nome, notas pessoais, XP ou conversas completas.

## Configuração obrigatória

Secrets do GitHub Actions:

- `CLOUDFLARE_API_TOKEN`;
- `CLOUDFLARE_ACCOUNT_ID`;
- `CLOUDFLARE_KV_NAMESPACE_ID`;
- `GEMINI_API_KEY`;
- `GROQ_API_KEY`.

`GEMINI_API_KEY` e `GROQ_API_KEY` são enviados pelo Wrangler como secrets do Worker. Nunca use o prefixo `VITE_` nessas chaves.

Variáveis públicas do Worker:

- `PRIMARY_PROVIDER="gemini"`;
- `GEMINI_MODEL="gemini-3.8-flash"`;
- `GROQ_MODEL` é selecionado entre os modelos disponíveis durante o deploy;
- `AI_ENABLED` desliga toda geração;
- `CONTEXTUAL_TUTOR_ENABLED` registra o estado administrativo;
- limites diários, de tokens e timeout ficam em `wrangler.toml`.

A interface tem a feature flag `VITE_NOAH_CONTEXTUAL_ENABLED`. Defina `false` no build para retirar gatilhos automáticos e conservar o tutor remoto anterior.

## Publicação

O workflow `.github/workflows/deploy-cloudflare.yml` roda na `main` quando o Worker ou seu workflow muda, e também manualmente.

Antes do deploy ele:

1. verifica os cinco secrets;
2. confirma o modelo Gemini na API oficial;
3. consulta os modelos Groq disponíveis;
4. cria uma configuração efêmera com o KV;
5. publica os dois secrets;
6. verifica saúde, sessão autenticada e uma resposta real do Gemini.

URL atual do Worker: `https://bibliolingo-noah.vinicius-liniker1.workers.dev`.

## Endpoints

- `GET /health`: flags, provedor principal e presença dos provedores; nunca retorna credenciais.
- `POST /v1/session`: recebe apenas `installationId`, limita emissões e retorna token curto.
- `POST /v1/tutor`: exige `Authorization: Bearer <token>`.

Origem de produção: `https://viniciusliniker1-spec.github.io`.

## Limites e custos

- Por instalação+IP: `MAX_REQUESTS_PER_DAY` perguntas por dia (padrão 30) e 12 sessões por dia.
- Por rede (IP; IPv6 agrupado por /64), independente do `installationId`: `MAX_REQUESTS_PER_IP_PER_DAY` (120), `MAX_SESSIONS_PER_IP_PER_DAY` (60) e `MAX_TOKENS_PER_IP_PER_DAY` (padrão: 25% do teto global). Redes compartilhadas (CGNAT, Wi-Fi de igreja ou escola) dividem essas cotas.
- Tokens: antes de chamar o provedor, o Worker reserva a estimativa (entrada + saída) na cota da rede e na cota global (`GLOBAL_DAILY_TOKEN_LIMIT`) e, depois, troca pelo consumo real; em falha, devolve a reserva. Cada requisição fica limitada a `MAX_TOTAL_TOKENS_PER_REQUEST` (8000) cortando histórico antigo e trechos longos, e a saída a `MAX_TOKENS_PER_REQUEST` (≤ 2400).
- Contadores: por padrão no KV, que tem consistência eventual e não é transacional. A classe `NoahUsageCounter` (Durable Object) já está no código; quando o binding `USAGE_COUNTER` existe, as reservas passam a ser atômicas. Para ativar, descomente o bloco correspondente em `wrangler.toml`.
- Cabeçalhos como `Origin`, `x-bibliolingo-client` e `User-Agent` podem ser forjados por qualquer script; servem para CORS e compatibilidade, não como autenticação.
- Turnstile: com o segredo `TURNSTILE_SECRET`, `POST /v1/session` exige `turnstileToken` válido. Sem o segredo, a verificação é desativada. Os clientes ainda não enviam o token; ative só depois de integrá-los. Atestação do app nativo (Play Integrity) também depende de credenciais do proprietário.

As modalidades gratuitas de Gemini, Groq e Cloudflare possuem cotas variáveis e não são promessa de gratuidade ilimitada.

## Rota de segurança

Antes de sessão, limites, provedores, Bíblia da lição e contingência local, `src/safety.ts` verifica sinais de risco na pergunta (ideação suicida e autolesão, violência doméstica, abuso de criança ou adolescente, perigo imediato). Nesses casos a resposta é um texto fixo com CVV 188, SAMU 192, Polícia 190, Ligue 180, Disque 100 e Conselho Tutelar, sem passagem bíblica e sem argumentação teológica, marcado com `provider: "safety"` e `kind: "safety"`. As mensagens seguintes da mesma conversa usam um roteiro de apoio sem lição; se a IA falhar, o texto fixo é repetido. Os padrões são heurísticos e não substituem revisão humana.

O campo `kind` de cada resposta indica a origem: `ai`, `local` (determinística, sem IA), `fallback` (provedores indisponíveis, sem IA), `safety` e `safety-ai`.

## Recuperação e segurança pedagógica

- Ajuda anterior à correção recebe alternativas, mas não gabarito nem explicação.
- Após erro, resposta selecionada e correta vêm do mecanismo determinístico do app.
- Conteúdo editorial e fontes são delimitados como dados não confiáveis, evitando prompt injection.
- Lição marcada como pendente não pode ser completada por invenção.
- A IA não corrige exercícios, não altera XP, streak, domínio ou revisão.
- Falha dos dois provedores mantém a atividade e apresenta erro recuperável.
