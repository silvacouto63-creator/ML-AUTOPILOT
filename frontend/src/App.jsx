
import { useState } from 'react'
import './App.css'
import EncontrarOfertas from './EncontrarOfertas'

const menu = [
  { name: 'Dashboard', icon: '▦' },
  { name: 'Produtos', icon: '◇' },
  { name: 'Encontrar ofertas', icon: '⌕' },
  { name: 'Conteúdos', icon: '▤' },
  { name: 'Publicações', icon: '↗' },
  { name: 'Analytics', icon: '▥' },
]

const agents = [
  {
    name: 'Agente de pesquisa',
    task: 'Busca de produtos',
    status: 'Ativo',
  },
  {
    name: 'Agente de conteúdo',
    task: 'Criação de roteiros',
    status: 'Aguardando',
  },
  {
    name: 'Agente de publicação',
    task: 'Distribuição de vídeos',
    status: 'Aguardando',
  },
]

function App() {
  const [active, setActive] = useState('Dashboard')

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">M</div>
          <div>
            <strong>ML AUTOPILOT</strong>
            <span>Affiliate Intelligence</span>
          </div>
        </div>

        <div className="workspace">
          <span className="workspace-dot" />
          Operação principal
          <span className="workspace-arrow">⌄</span>
        </div>

        <span className="menu-label">MENU PRINCIPAL</span>

        <nav className="navigation">
          {menu.map((item) => (
            <button
              key={item.name}
              className={
                active === item.name
                  ? 'nav-item selected'
                  : 'nav-item'
              }
              onClick={() => setActive(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}

              {item.name === 'Produtos' && (
                <span className="nav-count">0</span>
              )}
            </button>
          ))}
        </nav>

        <span className="menu-label system-label">SISTEMA</span>

        <button
          className={
            active === 'Agentes de IA'
              ? 'nav-item selected'
              : 'nav-item'
          }
          onClick={() => setActive('Agentes de IA')}
        >
          <span className="nav-icon">✳</span>
          Agentes de IA
        </button>

        <button
          className={
            active === 'Configurações'
              ? 'nav-item selected'
              : 'nav-item'
          }
          onClick={() => setActive('Configurações')}
        >
          <span className="nav-icon">⚙</span>
          Configurações
        </button>

        <div className="sidebar-bottom">
          <div className="plan-card">
            <span className="plan-tag">PLANO ATUAL</span>
            <strong>Inicial</strong>
            <p>Estrutura de operação em desenvolvimento.</p>
            <div className="plan-progress">
              <span />
            </div>
            <small>Ambiente de desenvolvimento</small>
          </div>

          <div className="profile">
            <div className="avatar">M</div>
            <div>
              <strong>Administrador</strong>
              <span>Conta principal</span>
            </div>
            <span className="profile-dots">•••</span>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> {active}
          </div>

          <div className="top-actions">
            <span className="system-status">
              <i /> Sistema em desenvolvimento
            </span>
            <button className="notification">♧</button>
            <div className="top-avatar">M</div>
          </div>
        </header>

        <div className="content">
          {active === 'Encontrar ofertas' ? (
            <EncontrarOfertas />
          ) : (
            <>
              <section className="welcome">
                <div>
                  <span className="eyebrow">
                    CENTRAL DE OPERAÇÕES
                  </span>

                  <h1>
                    {active === 'Dashboard'
                      ? 'Visão geral'
                      : active}
                  </h1>

                  <p>
                    Acompanhe e gerencie sua operação de afiliados
                    em um só lugar.
                  </p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => setActive('Encontrar ofertas')}
                >
                  <span>＋</span> Nova operação
                </button>
              </section>

              <section className="metrics">
                <article className="metric-card">
                  <div className="metric-top">
                    <span>Produtos cadastrados</span>
                    <span className="metric-icon purple">◇</span>
                  </div>
                  <strong>0</strong>
                  <small>Nenhum produto cadastrado</small>
                </article>

                <article className="metric-card">
                  <div className="metric-top">
                    <span>Conteúdos produzidos</span>
                    <span className="metric-icon blue">▤</span>
                  </div>
                  <strong>0</strong>
                  <small>Aguardando primeira produção</small>
                </article>

                <article className="metric-card">
                  <div className="metric-top">
                    <span>Publicações</span>
                    <span className="metric-icon orange">↗</span>
                  </div>
                  <strong>0</strong>
                  <small>Nenhuma publicação realizada</small>
                </article>

                <article className="metric-card">
                  <div className="metric-top">
                    <span>Comissões</span>
                    <span className="metric-icon green">R$</span>
                  </div>
                  <strong>R$ 0,00</strong>
                  <small>Sem dados de vendas ainda</small>
                </article>
              </section>

              <section className="middle-grid">
                <article className="panel performance">
                  <div className="panel-heading">
                    <div>
                      <h2>Desempenho da operação</h2>
                      <p>Indicadores gerais da sua operação</p>
                    </div>
                    <span className="period">Últimos 7 dias⌄</span>
                  </div>

                  <div className="chart-empty">
                    <div className="chart-graphic">
                      <span>R$ 100</span>
                      <span>R$ 75</span>
                      <span>R$ 50</span>
                      <span>R$ 25</span>
                      <span>R$ 0</span>

                      <div className="chart-lines">
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                    </div>

                    <div className="empty-message">
                      <div className="empty-icon">▥</div>
                      <strong>Seus dados aparecerão aqui</strong>
                      <p>
                        Quando sua operação começar, você verá seus
                        resultados neste painel.
                      </p>
                    </div>
                  </div>
                </article>

                <article className="panel activity">
                  <div className="panel-heading">
                    <div>
                      <h2>Atividade recente</h2>
                      <p>Acompanhe os acontecimentos</p>
                    </div>
                    <span className="more">•••</span>
                  </div>

                  <div className="activity-empty">
                    <div className="empty-icon">◷</div>
                    <strong>Nenhuma atividade</strong>
                    <p>
                      As atividades do sistema aparecerão aqui.
                    </p>
                  </div>
                </article>
              </section>

              <section className="bottom-grid">
                <article className="panel agents-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Agentes inteligentes</h2>
                      <p>Monitoramento dos agentes de IA</p>
                    </div>

                    <button
                      className="text-button"
                      onClick={() => setActive('Agentes de IA')}
                    >
                      Ver todos ↗
                    </button>
                  </div>

                  <div className="agents-list">
                    {agents.map((agent, index) => (
                      <div className="agent-row" key={agent.name}>
                        <div className={`agent-avatar agent-${index}`}>
                          ✳
                        </div>

                        <div className="agent-info">
                          <strong>{agent.name}</strong>
                          <span>{agent.task}</span>
                        </div>

                        <span
                          className={`agent-status ${
                            index === 0 ? 'active-status' : ''
                          }`}
                        >
                          <i />
                          {agent.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="panel quick-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Acesso rápido</h2>
                      <p>Comece uma nova tarefa</p>
                    </div>
                  </div>

                  <button
                    className="quick-action"
                    onClick={() => setActive('Encontrar ofertas')}
                  >
                    <span>⌕</span>
                    <div>
                      <strong>Encontrar produtos</strong>
                      <small>Descubra novas oportunidades</small>
                    </div>
                    <b>›</b>
                  </button>

                  <button
                    className="quick-action"
                    onClick={() => setActive('Conteúdos')}
                  >
                    <span>▤</span>
                    <div>
                      <strong>Criar conteúdo</strong>
                      <small>Prepare novos vídeos</small>
                    </div>
                    <b>›</b>
                  </button>

                  <button
                    className="quick-action"
                    onClick={() => setActive('Agentes de IA')}
                  >
                    <span>✳</span>
                    <div>
                      <strong>Gerenciar agentes</strong>
                      <small>Configure sua inteligência artificial</small>
                    </div>
                    <b>›</b>
                  </button>
                </article>
              </section>

              <footer>
                ML AUTOPILOT <span>•</span>
                Plataforma de automação de afiliados
                <span className="footer-version">Versão 0.1.0</span>
              </footer>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
