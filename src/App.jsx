import { useState } from 'react';
import { Gamepad2, Users, Plus, ArrowRight, Zap, ShieldCheck, Radio } from 'lucide-react';

export default function App() {
  const [roomCode, setRoomCode] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [notice, setNotice] = useState('');

  function comingSoon(action) {
    setNotice(action + ': a interface inicial está pronta. A próxima etapa conecta salas reais ao Supabase.');
  }

  return (
    <main className="shell">
      <nav className="nav">
        <a className="brand" href="#top"><span className="brand-icon"><Gamepad2 size={21}/></span><span>PLAY<span className="accent">ROOM</span></span></a>
        <span className="online"><i/> MULTIPLAYER</span>
      </nav>
      <section className="hero" id="top">
        <div className="eyebrow"><Zap size={14}/> A DISTÂNCIA, MAS JUNTOS</div>
        <h1>Seu grupo.<br/><span>Seu jogo.</span><br/>Sua sala.</h1>
        <p className="lead">Crie uma sala, convide seus amigos e joguem juntos — cada um no seu próprio celular.</p>
        <div className="panel">
          <label htmlFor="player">COMO PODEMOS TE CHAMAR?</label>
          <input id="player" value={playerName} onChange={e=>setPlayerName(e.target.value)} placeholder="Digite seu apelido" maxLength={20}/>
          <button className="primary" onClick={()=>comingSoon('Criar sala')}><Plus size={18}/> Criar uma sala</button>
          <div className="or"><span/> OU ENTRE COM UM CÓDIGO <span/></div>
          <div className="join-row"><input aria-label="Código da sala" value={roomCode} onChange={e=>setRoomCode(e.target.value.toUpperCase().slice(0,8))} placeholder="EX: A7K9P2"/><button className="join" onClick={()=>comingSoon('Entrar na sala')} aria-label="Entrar"><ArrowRight size={20}/></button></div>
          <small>O código será compartilhado por quem criar a sala.</small>
        </div>
        {notice && <p className="notice" role="status">{notice}</p>}
      </section>
      <section className="features">
        <div className="section-label">FEITO PARA JOGAR EM GRUPO</div>
        <div className="feature-grid">
          <article><Users/><h3>Cada um no seu celular</h3><p>Sem precisar dividir a mesma tela ou estar no mesmo lugar.</p></article>
          <article><Radio/><h3>Partida sincronizada</h3><p>As ações e o andamento do jogo acompanham todos em tempo real.</p></article>
          <article><ShieldCheck/><h3>Salas por convite</h3><p>Entre usando um código e jogue com quem você convidar.</p></article>
        </div>
      </section>
      <footer><span className="brand"><Gamepad2 size={17}/> PLAY<span className="accent">ROOM</span></span><span>PRIMEIRA VERSÃO EM CONSTRUÇÃO</span></footer>
    </main>
  );
}
