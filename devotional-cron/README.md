# Disparo externo do devocional (05:30)

Worker da Cloudflare com cron que pede ao GitHub para rodar o workflow `daily-devotional.yml` às 05:30 de
Brasília (08:30 UTC), no minuto certo, sem depender do atraso do agendamento do GitHub Actions.

Se o devocional do dia já existe em `mobile/public/devotionals`, o disparo não faz nada.

## Instalar (uma vez)

1. Crie um token no GitHub: Settings → Developer settings → Fine-grained tokens. Repositório: só
   `Bibliolingo`. Permissão: **Actions: Read and write** (mais nada). Validade: a maior possível.
2. No terminal, dentro desta pasta:

   ```bash
   cd devotional-cron
   npx wrangler login
   npx wrangler secret put GITHUB_TOKEN   # cole o token quando pedir
   npx wrangler deploy
   ```

3. Teste: abra `https://bibliolingo-devotional-cron.<sua-conta>.workers.dev/?run=1`.
   Deve responder "já publicado" ou "Workflow disparado".

O workflow precisa estar no branch `main` (já está). O token nunca vai para o repositório.
