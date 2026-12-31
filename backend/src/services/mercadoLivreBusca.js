import { obterAccessToken } from './mercadoLivreAuth.js'

const CATEGORIAS = {
  'Eletrônicos': 'MLB1000', 'Casa e decoração': 'MLB1574', 'Moda': 'MLB1430',
  'Beleza': 'MLB1246', 'Esportes': 'MLB1276', 'Games': 'MLB1144',
}

export async function buscarProdutos({ busca, precoMin, precoMax, categoria, ordenacao }) {
  const params = new URLSearchParams({ q: busca, limit: '24' })
  if (CATEGORIAS[categoria]) params.set('category', CATEGORIAS[categoria])
  if (ordenacao === 'preco') params.set('sort', 'price_asc')
  if (precoMin || precoMax) params.set('price', `${precoMin || 0}-${precoMax || '*'}`)

  const token = await obterAccessToken()
  const resposta = await fetch(`${process.env.ML_API_BASE || 'https://api.mercadolibre.com'}/sites/MLB/search?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  const dados = await resposta.json().catch(() => ({}))
  if (!resposta.ok) throw new Error(`Busca no Mercado Livre falhou (${resposta.status}): ${dados.message || dados.error || 'erro desconhecido'}`)

  return (dados.results || []).map((item) => ({
    id: item.id,
    titulo: item.title,
    preco: item.price,
    imagem: (item.thumbnail || '').replace('http://', 'https://'),
    vendedor: item.seller?.nickname || 'Vendedor não informado',
    condicao: item.condition,
    link: item.permalink,
  }))
}
