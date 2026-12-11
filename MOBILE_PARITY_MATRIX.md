# Matriz de paridade funcional — Bibliolingo Mobile

Escrita em 17 de outubro de 2026 para a branch `feature/bibliolingo-mobile-full-parity`.  
Revisada em 10 de dezembro de 2026 contra o código de `mobile/` no `main`.  
Base preservada: Expo SDK 57.  
Fonte da verdade: Web em `src/`, dados em `public/`, Worker em `worker/` e backend em `supabase/`.

Legenda:

- **Implementado**: código funcional conectado a conteúdo/estado real.
- **CI**: coberto por testes, TypeScript e/ou export Android automatizados.
- **Físico/externo**: exige aparelho, credencial ou serviço configurado; não é alegado como validado.

## Paridade por área

> **Revisão de 10 de dezembro de 2026 (branch `main`).** Esta tabela foi
> conferida contra o código de `mobile/` no `main`. As linhas que antes diziam
> "Implementado" para Bíblia, Revisão, Notificações, OAuth, biometria e outras
> áreas descreviam a branch `feature/bibliolingo-mobile-full-parity`, cujo
> código **não está no `main`**. Estado real abaixo.

| Área | Origem Web | Implementação Mobile no `main` | Estado |
|---|---|---|---|
| Jornada canônica | catálogo + `unlocks.ts` | Início com próximo passo, aba Trilhas com os 66 livros e bloqueios | Implementado + CI |
| Livro individual | AppContext/modo de estudo | `app/book/[bookId].tsx`: unidades, lições e checkpoints com bloqueio sequencial | Implementado; sem alternância de modo de estudo |
| Catálogo | `src/content/catalog.ts` | importação direta de `../src`, sem cópia editorial | Implementado |
| Engine | players Web | `app/lesson/[activityId].tsx` (lições e checkpoints da jornada bíblica) | Implementado + CI |
| Exercícios | `ExerciseView` | `ExerciseCard`: múltipla escolha, completar (escolha) e blocos ordenáveis | Implementado + CI |
| Checkpoints | domínio/catálogos | aprovação por precisão mínima e tela de resultado | Implementado |
| Referências | preview/leitor Web | rótulo da referência exibido no passo; **sem leitor para abrir** | Parcial |
| Resultados | players Web | `app/result.tsx`: acertos, erros, XP e precisão | Implementado |
| Bíblia | `Bible.tsx` + serviços | **não existe** rota nem leitor bíblico no Mobile | Não implementado |
| Notas/marcações | estado Web | não existe | Não implementado |
| Compartilhamento | Web Share/clipboard | não existe | Não implementado |
| Grego NT / Grego Bíblico / Dicionário | `greekNewTestament.ts`, catálogo, léxico | não existem no Mobile | Não implementado |
| Formação | catálogo/players | não existe | Não implementado |
| Aprofundar | catálogo/players | não existe | Não implementado |
| Noah | Worker + Noah Web | `ProfessorNoahModal`: contexto da questão, pista, contexto bíblico e histórico curto enviado ao Worker | Implementado; backend real externo |
| Revisão | `review.ts` | **não existe** aba/rota de Revisão; o resultado só sinaliza "revisão necessária" | Não implementado |
| XP/nível | domínio compartilhado | regras compartilhadas de `../src/domain` | Implementado + CI |
| Streak | `streak.ts` | dias seguidos no progresso local | Implementado + CI |
| Corações | regras Web | não existe | Não implementado |
| Conquistas | `achievements.ts` | só os IDs conquistados são enviados na sincronização; **sem tela** | Parcial |
| Perfil | `Profile.tsx` | XP, nível, dias seguidos, lições, edição de nome/usuário/avatar, sair e excluir conta | Implementado (escopo reduzido) |
| Conta | Supabase Auth | e-mail/senha: cadastro, login e recuperação. **Sem OAuth Google/Facebook e sem biometria** | Implementado (só e-mail/senha) |
| Sessão | Web/local | SecureStore; entrada login/cadastro/visitante | Implementado |
| Sync principal | `src/sync` + Supabase | fila local de eventos e envio ao Supabase (`services/syncRemote.ts`) | Implementado; validação Web↔Mobile externa |
| Migração local | sync engine | detecção de migração e mesclagem da projeção de progresso | Implementado |
| Backup | schema Web | não existe | Não implementado |
| Notificações | política compartilhada | **não existe** (nenhuma dependência de notificações no app) | Não implementado |
| Offline | persistência/cache | progresso local (AsyncStorage) e fila de sincronização posterior | Parcial (sem cache de Bíblia/léxico) |
| Sons, vibração, confetes, ícone | — | não existem | Não implementado |
| EAS | — | não há `eas.json` no `main` | Não configurado |
| iOS | arquitetura Expo | `bundleIdentifier` em `app.json` | aparelho/build iOS não validados |

## Rotas Mobile (no `main`)

- `/`: autenticação ou visitante;
- `/(tabs)`: Início (Jornada);
- `/(tabs)/tracks`: Trilhas (66 livros);
- `/(tabs)/profile`: Perfil/Conta;
- `/book/[bookId]`: livro, unidades e atividades;
- `/lesson/[activityId]`: lição ou checkpoint da jornada bíblica;
- `/result`: resultado da atividade.

Não existem no `main`: `/(tabs)/bible`, `/(tabs)/study`, `/(tabs)/achievements`,
`/(tabs)/review`, `/activity/...`, `/greek`, `/formation`, `/deepen` e
`/notification-settings`.

## Evidências automatizadas

> As execuções de CI abaixo foram registradas na branch `feature/bibliolingo-mobile-full-parity` e não valem como evidência para o código do `main`.

Commit-base validado: `b4e760ae2c221ad086d4c1fa4af13afbd3226f69`.

- Web CI #258: auditoria passou; 123/123 testes; build Vite passou.
- Mobile Expo CI #115: Expo install check; Expo Doctor 21/21; 11/11 testes; TypeScript; export Android.
- Bundle Android Hermes: 5,5 MB e 1.846 módulos.

Commits documentais posteriores não alteram a aplicação; o head final deve repetir os dois workflows antes de revisão.

## Limites que não podem ser convertidos em “testado” pela CI

- UX completa em aparelho, teclado, safe areas, TalkBack e encerramento pelo Android;
- sincronização real entre dois dispositivos;
- respostas reais do Worker quando indisponível/configuração ausente;
- instalação Android e iOS.

Notificações, OAuth Google/Facebook e biometria não aparecem nesta lista
porque não há código deles no `main`: precisam ser implementados antes de
qualquer validação.
