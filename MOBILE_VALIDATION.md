# Validação do Bibliolingo Mobile — Expo SDK 57

Data: 17 de outubro de 2026  
Branch: `feature/bibliolingo-mobile-full-parity`  
PR: [#43](https://github.com/viniciusliniker1-spec/Bibliolingo/pull/43)

> **Revisão de 10 de dezembro de 2026.** Este registro descrevia o pacote da
> branch `feature/bibliolingo-mobile-full-parity` (PR #43). Conferido contra o
> código de `mobile/` no `main`, a maior parte do pacote **não está no `main`**.
> A lista abaixo indica o estado real de cada item.

## Pacote de melhorias — estado no `main`

| Item | No `main` |
|---|---|
| Revisão somente de conceitos errados; acerto na revisão resolve o conceito | **Não existe** (não há tela/rota de Revisão no Mobile) |
| Próximo passo e Continuar sem forçar revisão | Próximo passo existe; não há fluxo de revisão |
| Modal do Noah ajustado ao teclado Android | Existe (`KeyboardAvoidingView` em `ProfessorNoahModal`) |
| Login/cadastro/recuperação Supabase | Existe (e-mail e senha) |
| OAuth Google/Facebook pelo navegador | **Não existe** |
| Proteção biométrica da sessão | **Não existe** (sem `expo-local-authentication`) |
| Catálogos de Grego/Formação memorizados | **Não se aplica**: Grego e Formação não existem no Mobile |
| Grego original no NT com transliteração | **Não existe** |
| Sons, feedback tátil e confetes | **Não existem** |
| Um lembrete local agendado | **Não existe** (sem `expo-notifications`) |
| Ícone Android/iOS a partir da arte | **Não existe** (`app.json` só define a cor de fundo do ícone adaptativo) |

## Validação automatizada (branch `feature/bibliolingo-mobile-full-parity`)

As execuções abaixo não valem como evidência para o `main`.

Head funcional antes desta atualização documental: `ae3b9d141a7a8936c9932b873cf4863926315520`.

- [Web CI #267](https://github.com/viniciusliniker1-spec/Bibliolingo/actions/runs/39035028822): sucesso;
- [Mobile Expo CI #124](https://github.com/viniciusliniker1-spec/Bibliolingo/actions/runs/39035028866): sucesso;
- Expo Doctor: 21/21;
- testes Web, Worker e domínio: sucesso;
- testes Mobile: sucesso;
- TypeScript Mobile: sucesso;
- export/bundle Android: sucesso;
- Expo SDK mantido em 57.

## Validação externa ainda obrigatória (código do `main`)

A CI não substitui instalação do APK. É necessário validar em Android real:

1. campo do Noah visível com o teclado aberto;
2. uma lição com erro e outra perfeita, incluindo próximo passo e resultado;
3. e-mail/senha com o Supabase real;
4. sincronização do progresso com a conta (Web ↔ Mobile).

Revisão, sons, vibração, confetes, lembretes, ícone, biometria e
Google/Facebook só entram nesta lista depois de implementados no `main`.
