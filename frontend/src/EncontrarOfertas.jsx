
import { useState } from 'react'
import { pesquisarProdutos } from './services/mercadoLivre'

function EncontrarOfertas() {
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('Todas')
  const [precoMin, setPrecoMin] = useState('')
  const [precoMax, setPrecoMax] = useState('')
  const [comissao, setComissao] = useState('')
  const [ordenacao, setOrdenacao] = useState('relevancia')

  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')
  const [pesquisou, setPesquisou] = useState(false)

  async function pesquisar(event) {
    event.preventDefault()

    if (!busca.trim()) {
      setErro('Digite o nome de um produto.')
      return
    }

    if (
      precoMin &&
      precoMax &&
      Number(precoMin) > Number(precoMax)
    ) {
      setErro('O preço mínimo não pode ser maior que o máximo.')
      return
    }

    setCarregando(true)
    setErro('')
    setPesquisou(true)
    setProdutos([])

    try {
      const resultados = await pesquisarProdutos({
        busca,
        precoMin,
        precoMax,
        categoria,
        ordenacao,
      })

      setProdutos(resultados)
    } catch (error) {
      setErro(error.message || 'Erro ao pesquisar produtos.')
    } finally {
      setCarregando(false)
    }
  }

  function formatarPreco(valor) {
    return Number(valor).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    })
  }

  return (
    <div className="offers-page">

      <section className="offers-header">
        <div>
          <span className="eyebrow">INTELIGÊNCIA DE MERCADO</span>
          <h2>Encontrar ofertas</h2>
          <p>Descubra produtos com potencial para gerar comissões.</p>
        </div>

        <span className="offers-status">⌕ Garimpeiro</span>
      </section>

      <section className="offers-stats">
        <article className="offer-stat">
          <span>Produtos encontrados</span>
          <strong>{produtos.length}</strong>
          <small>
            {pesquisou ? 'Resultado da pesquisa' : 'Aguardando pesquisa'}
          </small>
        </article>

        <article className="offer-stat">
          <span>Ofertas analisadas</span>
          <strong>0</strong>
          <small>Análise automática pendente</small>
        </article>

        <article className="offer-stat">
          <span>Oportunidades</span>
          <strong>0</strong>
          <small>Aguardando análise</small>
        </article>

        <article className="offer-stat">
          <span>Comissão potencial</span>
          <strong>--</strong>
          <small>Dados de afiliado pendentes</small>
        </article>
      </section>

      <section className="panel offer-search-panel">
        <div className="panel-heading">
          <div>
            <h2>Pesquisar produtos</h2>
            <p>Configure os filtros para encontrar oportunidades.</p>
          </div>

          <span className="search-icon">⌕</span>
        </div>

        <form onSubmit={pesquisar}>
          <label className="offer-label">
            O que você procura?
          </label>

          <input
            className="offer-input"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Ex.: fone Bluetooth, smartwatch, air fryer..."
          />

          <div className="offer-filters">

            <div>
              <label className="offer-label">Categoria</label>

              <select
                className="offer-input"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
              >
                <option>Todas</option>
                <option>Eletrônicos</option>
                <option>Casa e decoração</option>
                <option>Moda</option>
                <option>Beleza</option>
                <option>Esportes</option>
                <option>Games</option>
                <option>Outros</option>
              </select>
            </div>

            <div>
              <label className="offer-label">Preço mínimo (R$)</label>

              <input
                className="offer-input"
                type="number"
                min="0"
                value={precoMin}
                onChange={(e) => setPrecoMin(e.target.value)}
                placeholder="0,00"
              />
            </div>

            <div>
              <label className="offer-label">Preço máximo (R$)</label>

              <input
                className="offer-input"
                type="number"
                min="0"
                value={precoMax}
                onChange={(e) => setPrecoMax(e.target.value)}
                placeholder="1.000,00"
              />
            </div>

            <div>
              <label className="offer-label">Comissão mínima</label>

              <select
                className="offer-input"
                value={comissao}
                onChange={(e) => setComissao(e.target.value)}
              >
                <option value="">Qualquer comissão</option>
                <option value="5">A partir de 5%</option>
                <option value="10">A partir de 10%</option>
                <option value="15">A partir de 15%</option>
                <option value="20">A partir de 20%</option>
              </select>
            </div>

          </div>

          <button
            className="primary-button offer-submit"
            type="submit"
            disabled={carregando}
          >
            {carregando
              ? 'Pesquisando...'
              : '⌕ Pesquisar oportunidades'}
          </button>
        </form>
      </section>

      <section className="panel offer-results">
        <div className="panel-heading">
          <div>
            <h2>Resultados da pesquisa</h2>
            <p>Produtos encontrados no Mercado Livre.</p>
          </div>

          <select
            className="offer-sort"
            value={ordenacao}
            onChange={(e) => setOrdenacao(e.target.value)}
          >
            <option value="relevancia">Mais relevantes</option>
            <option value="preco">Menor preço</option>
          </select>
        </div>

        {carregando && (
          <div className="offer-empty">
            <h3>Buscando produtos...</h3>
            <p>Consultando o Mercado Livre.</p>
          </div>
        )}

        {!carregando && erro && (
          <div className="offer-empty">
            <h3>Não foi possível realizar a pesquisa</h3>
            <p>{erro}</p>
          </div>
        )}

        {!carregando && !erro && pesquisou && produtos.length === 0 && (
          <div className="offer-empty">
            <h3>Nenhum produto encontrado</h3>
            <p>
              Tente pesquisar outro produto ou alterar os filtros.
            </p>
          </div>
        )}

        {!carregando && !erro && !pesquisou && (
          <div className="offer-empty">
            <div className="offer-empty-icon">⌕</div>

            <h3>Nenhuma pesquisa realizada</h3>

            <p>
              Utilize os filtros acima para começar a encontrar
              produtos e descobrir novas oportunidades.
            </p>

            <span>Conectado à API do Mercado Livre</span>
          </div>
        )}

        {!carregando && !erro && produtos.length > 0 && (
          <div className="offer-products">
            {produtos.map((produto) => (
              <article className="offer-product" key={produto.id}>
                <img
                  src={produto.imagem}
                  alt={produto.titulo}
                  className="offer-product-image"
                />

                <div className="offer-product-info">
                  <h3>{produto.titulo}</h3>

                  <strong>{formatarPreco(produto.preco)}</strong>

                  <small>
                    Vendedor: {produto.vendedor}
                  </small>

                  <small>
                    {produto.condicao === 'new' ? 'Novo' : 'Usado'}
                  </small>

                  <a
                    href={produto.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver produto no Mercado Livre ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

    </div>
  )
}

export default EncontrarOfertas
