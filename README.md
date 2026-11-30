# Auren Lab: plataforma (fase 1)

Next.js 14 (App Router) + TypeScript + Supabase. Site público, login, painel admin, portal do criador e portal da marca.

> **Aviso:** este código foi escrito sem poder instalar nem executar o projeto. Ele ainda não foi compilado nem testado.
> Espere pequenos erros na primeira execução e corrija-os com o Claude Code (cole o erro e peça a correção).

## 1. Banco de dados (Supabase)
1. Crie um projeto em supabase.com.
2. SQL Editor: cole `supabase/schema.sql` e rode.
3. Authentication > Users > Add user: crie o seu usuário. Depois rode (com o seu e-mail):
   `update profiles set role = 'admin' where id = (select id from auth.users where email = 'SEU-EMAIL');`
4. Authentication > URL Configuration: em Site URL e Redirect URLs, coloque `http://localhost:3000` (depois, o endereço final).
5. Authentication > Email Templates: troque o link dos modelos **Invite user** e **Reset password** por:
   - Invite: `{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&type=invite&next=/redefinir-senha`
   - Reset: `{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&type=recovery&next=/redefinir-senha`
6. (Opcional agora) Storage: bucket privado `deliverables`, para a fase 2.

## 2. Rodar localmente
```bash
cp .env.example .env.local   # preencha as 3 chaves do Supabase (Project Settings > API)
npm install
npm run dev                  # http://localhost:3000
```
`SUPABASE_SERVICE_ROLE_KEY` é secreta: só no servidor, nunca em repositório público.

## 3. O que já existe
- Site público: Início, Marcas, Criadores, Serviços, Sobre, Contato, FAQ, `sitemap.xml`, `robots.txt` e metadados.
- Formulários de criadores, marcas e contato gravando no banco (validação com zod, isca anti-spam, consentimento LGPD registrado).
- Login, recuperação e definição de senha. Rotas protegidas por papel (middleware + regras RLS do banco).
- Admin: resumo com números calculados do banco; aprovar/rejeitar candidaturas (convida o criador por e-mail e cria o perfil); consultas de marcas com status e criação de conta; criadores (categoria e status); campanhas (status, convites, participação); lançamentos financeiros separados em orçamento do cliente, pagamento a criador, despesa e receita da agência.
- Portal do criador: visão geral, campanhas disponíveis, candidatura, convites, notificações, edição de perfil.
- Portal da marca: visão geral, pedido de campanha, descoberta de criadores com filtros (sem e-mail nem WhatsApp), relatórios lançados pela equipe.

## 4. Fase 2 (ainda não feito)
- Entregas: criador envia link/arquivo e vê feedback; marca aprova ou pede revisão (as tabelas e regras já existem).
- Tela do admin para lançar relatórios de performance e revisar entregas.
- Versão em inglês (rotas /en), envio de e-mails e WhatsApp, integrações de métricas e pagamentos.
- Fotos reais no site.

## 5. Publicar (por último)
Suba o projeto no GitHub, importe na Vercel, copie as variáveis do `.env.local` e depois conecte o domínio.

## 6. Testes antes de abrir ao público
Candidatura de criador > aprovar no admin > convite por e-mail > criar senha > entrar no portal.
Consulta de marca > criar conta > pedido de campanha > abrir campanha no admin > criador se candidata.
Confirme que um criador não acessa `/admin` nem `/portal/marca`, e vice-versa.
