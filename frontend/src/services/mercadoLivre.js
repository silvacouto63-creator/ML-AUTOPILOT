// Busca de produtos via backend do ML AUTOPILOT.
// As credenciais do Mercado Livre ficam só no backend — nunca aqui.
const BACKEND = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3333'

export async function pesquisarProdutos({ busca, precoMin, precoMax, categoria, ordenacao }) {
  const params = new URLSearchParams({ busca, precoMin, precoMax, categoria, ordenacao })

  let resposta
  try {
    resposta = await fetch(`${BACKEND}/api/produtos?${params}`)
  } catch {
    throw new Error('Backend do ML AUTOPILOT não está rodando. Inicie com "npm run dev" na pasta backend.')
  }

  const dados = await resposta.json().catch(() => ({}))
  if (!resposta.ok) throw new Error(dados.erro || `Erro na busca (${resposta.status}).`)
  return dados.produtos || []
}
