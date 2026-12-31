// Autenticação OAuth 2.0 do Mercado Livre com proteção CSRF (state),
// refresh token de uso único persistido com permissão restrita (0600)
// e escopos mínimos (somente leitura).
import { randomBytes, timingSafeEqual, createHash } from 'node:crypto'
import { readFileSync, writeFileSync, existsSync, chmodSync } from 'node:fs'

const API = process.env.ML_API_BASE || 'https://api.mercadolibre.com'
const TOKEN_FILE = new URL('../../.tokens.json', import.meta.url)
const ESCOPOS = 'read' // permissão mínima: apenas leitura

let cache = { accessToken: null, expiresAt: 0, refreshToken: null }
let statePendente = null
let codeVerifierPendente = null

// Recupera refresh token salvo (sobrevive a reinício do servidor)
if (existsSync(TOKEN_FILE)) {
  try { cache.refreshToken = JSON.parse(readFileSync(TOKEN_FILE, 'utf8')).refreshToken || null } catch {}
}
if (!cache.refreshToken && process.env.ML_REFRESH_TOKEN) cache.refreshToken = process.env.ML_REFRESH_TOKEN

// Persistência do refresh token: disco local é efêmero no Render free, então
// se TOKEN_STORE_URL/TOKEN_STORE_TOKEN estiverem definidos (Upstash Redis
// gratuito, via REST), o token é salvo lá; senão, arquivo local 0600.
const STORE_URL = process.env.TOKEN_STORE_URL
const STORE_TOKEN = process.env.TOKEN_STORE_TOKEN

async function salvarRefreshToken(token) {
  // Cada refresh token do ML é de uso único: ao renovar, o novo substitui o
  // antigo IMEDIATAMENTE, antes de qualquer outra operação.
  cache.refreshToken = token
  if (STORE_URL && STORE_TOKEN) {
    await fetch(`${STORE_URL}/set/ml_refresh_token/${encodeURIComponent(token)}`, {
      headers: { Authorization: `Bearer ${STORE_TOKEN}` },
    }).catch(() => {})
    return
  }
  writeFileSync(TOKEN_FILE, JSON.stringify({ refreshToken: token }), { mode: 0o600 })
  try { chmodSync(TOKEN_FILE, 0o600) } catch {}
}

async function carregarRefreshToken() {
  if (cache.refreshToken) return cache.refreshToken
  if (STORE_URL && STORE_TOKEN) {
    try {
      const r = await fetch(`${STORE_URL}/get/ml_refresh_token`, {
        headers: { Authorization: `Bearer ${STORE_TOKEN}` },
      })
      const dados = await r.json().catch(() => ({}))
      if (dados.result) cache.refreshToken = dados.result
    } catch {}
  }
  return cache.refreshToken
}

function credenciais() {
  const { ML_CLIENT_ID, ML_CLIENT_SECRET } = process.env
  if (!ML_CLIENT_ID || !ML_CLIENT_SECRET) {
    throw new Error('Credenciais do Mercado Livre não configuradas. Preencha ML_CLIENT_ID e ML_CLIENT_SECRET no backend/.env')
  }
  return { ML_CLIENT_ID, ML_CLIENT_SECRET }
}

async function pedirToken(body) {
  const resposta = await fetch(`${API}/oauth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
    body: new URLSearchParams(body),
  })
  const dados = await resposta.json().catch(() => ({}))
  if (!resposta.ok) throw new Error(`Falha na autenticação com o Mercado Livre (${resposta.status}): ${dados.message || dados.error || 'erro desconhecido'}`)
  if (dados.refresh_token) await salvarRefreshToken(dados.refresh_token)
  cache.accessToken = dados.access_token
  cache.expiresAt = Date.now() + (dados.expires_in - 60) * 1000
  return dados
}

export function urlDeAutorizacao() {
  const { ML_CLIENT_ID } = credenciais()
  statePendente = randomBytes(32).toString('hex') // anti-CSRF, uso único
  codeVerifierPendente = randomBytes(32).toString('base64url') // PKCE, uso único
  const codeChallenge = createHash('sha256').update(codeVerifierPendente).digest('base64url')
  const redirect = process.env.ML_REDIRECT_URI || 'http://localhost:3333/auth/callback'
  const params = new URLSearchParams({
    response_type: 'code', client_id: ML_CLIENT_ID,
    redirect_uri: redirect, state: statePendente, scope: ESCOPOS,
    code_challenge: codeChallenge, code_challenge_method: 'S256',
  })
  return `https://auth.mercadolivre.com.br/authorization?${params}`
}

export function validarState(stateRecebido) {
  if (!statePendente || !stateRecebido) return false
  const a = Buffer.from(statePendente), b = Buffer.from(String(stateRecebido))
  const ok = a.length === b.length && timingSafeEqual(a, b)
  statePendente = null // uso único, válido ou não
  return ok
}

export async function trocarCodigoPorToken(code) {
  const { ML_CLIENT_ID, ML_CLIENT_SECRET } = credenciais()
  return pedirToken({
    grant_type: 'authorization_code', client_id: ML_CLIENT_ID, client_secret: ML_CLIENT_SECRET,
    code, redirect_uri: process.env.ML_REDIRECT_URI || 'http://localhost:3333/auth/callback',
    ...(codeVerifierPendente ? { code_verifier: codeVerifierPendente } : {}),
  }).finally(() => { codeVerifierPendente = null })
}

export async function obterAccessToken() {
  if (cache.accessToken && Date.now() < cache.expiresAt) return cache.accessToken
  const { ML_CLIENT_ID, ML_CLIENT_SECRET } = credenciais()
  await carregarRefreshToken()
  if (cache.refreshToken) {
    return (await pedirToken({ grant_type: 'refresh_token', client_id: ML_CLIENT_ID, client_secret: ML_CLIENT_SECRET, refresh_token: cache.refreshToken })).access_token
  }
  return (await pedirToken({ grant_type: 'client_credentials', client_id: ML_CLIENT_ID, client_secret: ML_CLIENT_SECRET })).access_token
}

export function statusAuth() {
  return {
    configurado: Boolean(process.env.ML_CLIENT_ID && process.env.ML_CLIENT_SECRET),
    autenticado: Boolean(cache.accessToken && Date.now() < cache.expiresAt),
    temRefreshToken: Boolean(cache.refreshToken),
  }
}
