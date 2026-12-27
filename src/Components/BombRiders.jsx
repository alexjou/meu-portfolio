import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Footer from './Footer'

const BombRiders = () => {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <>
      <section style={{ padding: '120px 20px 60px', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontSize: 72 }}>💣</div>
        <h1>BombRiders</h1>
        <p><strong>Status:</strong> em desenvolvimento</p>
        <p>Jogo em React e Three.js com camada Web3: multiplayer, economia própria e mundo aberto em evolução. Campanha, lobby, economia, mint e suporte a Meta Quest 3/XR atrás de flag, com pets.</p>
        <p><strong>Stack:</strong> React · Three.js · Web3 · XR/Quest 3</p>
        <p>O link público do jogo entra aqui quando a versão jogável for publicada.</p>
        <Link to="/meu-portfolio/">← Voltar ao portfólio</Link>
      </section>
      <Footer />
    </>
  )
}
export default BombRiders
