import React from 'react'
import { Link } from 'react-router-dom'
import Title from './Title'

const base = 'https://alexjou.github.io/portfolio-blockchain/#'
const projects = [
  { icon: '🛡️', title: 'SeedGuard', tag: 'Guardião de mensagens', color: '#22c55e', link: `${base}/seedguard`, desc: 'Guarde mensagens de forma segura na blockchain Ethereum. Salve e recupere textos protegidos por sua carteira.' },
  { icon: '🏦', title: 'KipuBank', tag: 'Banco descentralizado', color: '#3b82f6', link: `${base}/kipubank`, desc: 'Banco digital descentralizado. Deposite, saque e consulte seu saldo em ETH com limite e controle via smart contract.' },
  { icon: '🔐', title: 'Cofre', tag: 'Cofre de saldo', color: '#eab308', link: `${base}/cofre`, desc: 'Gerencie o saldo do Cliente em um Cofre digital. Deposite, saque e acompanhe transações internas entre contratos Ethereum.' },
  { icon: '🔄', title: 'SimpleDEX', tag: 'DEX & Liquidez', color: '#a855f7', link: `${base}/simpledex`, desc: 'DEX simples para Ethereum: adicione/remova liquidez, aprove tokens, faça swaps e veja os contratos. Frontend moderno, integração com MetaMask e Ethers.js.' },
]

const card = (color) => ({ border: `3px solid ${color}`, borderRadius: 16, padding: 24, maxWidth: 340, flex: '1 1 260px', background: '#0D1117', color: '#fff', textAlign: 'center', textDecoration: 'none' })

const Web3Projects = () => (
  <section id="Web3Projects" style={{ padding: '60px 20px' }}>
    <Title title="Web3 & Blockchain" desc="Projetos Ethereum com Solidity, Ethers.js e MetaMask — migrados do portfólio blockchain." />
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center', maxWidth: 1100, margin: '30px auto 0' }}>
      {projects.map((p) => (
        <a key={p.title} href={p.link} target="_blank" rel="noopener noreferrer" style={card(p.color)}>
          <div style={{ fontSize: 44 }}>{p.icon}</div>
          <h2 style={{ color: p.color }}>{p.title}</h2>
          <p>{p.desc}</p>
          <small style={{ color: p.color, fontWeight: 700 }}>{p.tag}</small>
        </a>
      ))}
      <Link to="/meu-portfolio/bombriders" style={card('#f97316')}>
        <div style={{ fontSize: 44 }}>💣</div>
        <h2 style={{ color: '#f97316' }}>BombRiders</h2>
        <p>Jogo em React e Three.js com camada Web3: multiplayer, economia própria e mundo aberto em evolução.</p>
        <small style={{ color: '#f97316', fontWeight: 700 }}>Em desenvolvimento</small>
      </Link>
    </div>
  </section>
)
export default Web3Projects
