import { createServer } from 'node:http'
import { readFileSync, existsSync } from 'node:fs'
import { urlDeAutorizacao, trocarCodigoPorToken, validarState, statusAuth } from './services/mercadoLivreAuth.js'
import { buscarProdutos } from './services/mercadoLivreBusca.js'

// Carrega backend/.env sem dependência externa
if (existsSync(new URL('../.env', import.meta.url))) {
  for (const linha of readFileSync(new URL('../.env', import.meta.url), 'utf8').split('\n')) {
    const m = linha.match(/^\s*([\w.]+)\s*=\s*(.*)\s*$/)
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2]
  }
}

const PORT = process.env.PORT || 3333

function json(res, status, corpo) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' })
  res.end(JSON.stringify(corpo))
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`)
  try {
    if (url.pathname === '/health') return json(res, 200, { ok: true, auth: statusAuth() })

    if (url.pathname === '/auth/login') {
      res.writeHead(302, { Location: urlDeAutorizacao() })
      return res.end()
    }

    if (url.pathname === '/auth/callback') {
      const code = url.searchParams.get('code')
      if (!validarState(url.searchParams.get('state'))) {
        return json(res, 403, { erro: 'State inválido ou expirado (proteção CSRF). Recomece por /auth/login.' })
      }
      if (!code) return json(res, 400, { erro: 'Código de autorização não recebido.' })
      await trocarCodigoPorToken(code)
      return json(res, 200, { ok: true, mensagem: 'Autenticado com o Mercado Livre. Refresh token salvo com segurança no backend.' })
    }

    if (url.pathname === '/api/produtos') {
      const busca = url.searchParams.get('busca') || ''
      if (!busca.trim()) return json(res, 400, { erro: 'Informe o termo de busca.' })
      const produtos = await buscarProdutos({
        busca,
        precoMin: url.searchParams.get('precoMin') || '',
        precoMax: url.searchParams.get('precoMax') || '',
        categoria: url.searchParams.get('categoria') || 'Todas',
        ordenacao: url.searchParams.get('ordenacao') || 'relevancia',
      })
      return json(res, 200, { produtos })
    }

    return json(res, 404, { erro: 'Rota não encontrada.' })
  } catch (erro) {
    return json(res, 502, { erro: erro.message })
  }
})

server.listen(PORT, () => console.log(`ML AUTOPILOT backend em http://localhost:${PORT}`))
