# ML AUTOPILOT — Backend
Node puro, sem dependências pagas. Credenciais só aqui, nunca no frontend.

## Rodar
1. Copie `.env.example` para `.env` e preencha ML_CLIENT_ID / ML_CLIENT_SECRET
   (app gratuito em https://developers.mercadolivre.com.br/devcenter,
   redirect URI: http://localhost:3333/auth/callback)
2. `npm run dev`
3. Abra http://localhost:3333/auth/login e autorize (escopo somente leitura)
4. No Windows, rode uma vez: `powershell -ExecutionPolicy Bypass -File proteger-tokens-windows.ps1`

## Rotas
- GET /health — status da autenticação
- GET /auth/login — inicia OAuth (state anti-CSRF, uso único)
- GET /auth/callback — retorno do ML, valida state, salva refresh token
- GET /api/produtos?busca=&precoMin=&precoMax=&categoria=&ordenacao=

## Segurança
- Refresh token de uso único: substituído em disco a cada renovação (.tokens.json, 0600 / ACL no Windows)
- Access token só em memória, renovado automaticamente antes de expirar
- Nenhum token é devolvido em resposta HTTP nem escrito em log
