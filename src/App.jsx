import { useEffect, useState } from 'react';
import { Gamepad2, Users, Plus, ArrowRight, Zap, ShieldCheck, Radio, Copy, LogOut } from 'lucide-react';
import { supabase } from './lib/supabase.js';

export default function App() {
  const [nickname,setNickname]=useState('');
  const [code,setCode]=useState('');
  const [room,setRoom]=useState(null);
  const [players,setPlayers]=useState([]);
  const [message,setMessage]=useState('');
  const [busy,setBusy]=useState(false);

  async function session() {
    if(!supabase) throw new Error('A conexão do Supabase ainda não foi configurada no site.');
    const {data:{session}}=await supabase.auth.getSession();
    if(!session){const {error}=await supabase.auth.signInAnonymously();if(error)throw error;}
  }
  async function refreshPlayers(id){
    const {data,error}=await supabase.from('room_players').select('id,nickname').eq('room_id',id).order('joined_at');
    if(error) setMessage(error.message); else setPlayers(data||[]);
  }
  useEffect(()=>{
    if(!room?.id||!supabase)return;
    refreshPlayers(room.id);
    const ch=supabase.channel('room-'+room.id)
      .on('postgres_changes',{event:'*',schema:'public',table:'room_players',filter:'room_id=eq.'+room.id},()=>refreshPlayers(room.id))
      .subscribe();
    return ()=>{supabase.removeChannel(ch);};
  },[room?.id]);
  async function runRoom(action){
    setBusy(true);setMessage('');
    try{
      if(!nickname.trim())throw new Error('Digite seu apelido primeiro.');
      await session();
      const {data,error}=action==='create'
        ? await supabase.rpc('create_room',{p_nickname:nickname.trim()})
        : await supabase.rpc('join_room',{p_code:code.trim(),p_nickname:nickname.trim()});
      if(error)throw error;
      setRoom({id:data[0].room_id,code:data[0].room_code});
      setMessage(action==='create'?'Sala criada! Compartilhe o código.':'Você entrou na sala!');
    }catch(e){setMessage(e.message||'Não foi possível concluir a operação.');}
    finally{setBusy(false);}
  }
  async function copyCode(){
    try{await navigator.clipboard.writeText(room.code);setMessage('Código copiado!');}
    catch{setMessage('Código da sala: '+room.code);}
  }
  async function leave(){
    const {data:{user}}=await supabase.auth.getUser();
    if(user)await supabase.from('room_players').delete().eq('room_id',room.id).eq('user_id',user.id);
    setRoom(null);setPlayers([]);setMessage('Você saiu da sala.');
  }

  return <main className="shell">
    <nav className="nav"><a className="brand" href="#"><span className="brand-icon"><Gamepad2 size={21}/></span><span>PLAY<span className="accent">ROOM</span></span></a><span className="online"><i/> MULTIPLAYER</span></nav>
    <section className="hero">
      <div className="eyebrow"><Zap size={14}/> A DISTÂNCIA, MAS JUNTOS</div>
      <h1>Seu grupo.<br/><span>Seu jogo.</span><br/>Sua sala.</h1>
      <p className="lead">Crie uma sala, convide seus amigos e joguem juntos — cada um no seu próprio celular.</p>
      {!room?<div className="panel">
        <label>COMO PODEMOS TE CHAMAR?</label>
        <input value={nickname} onChange={e=>setNickname(e.target.value)} placeholder="Digite seu apelido" maxLength={20}/>
        <button className="primary" disabled={busy} onClick={()=>runRoom('create')}><Plus size={18}/>{busy?'Aguarde...':'Criar uma sala'}</button>
        <div className="or"><span/> OU ENTRE COM UM CÓDIGO <span/></div>
        <div className="join-row"><input value={code} onChange={e=>setCode(e.target.value.toUpperCase().slice(0,8))} placeholder="EX: A7K9P2" aria-label="Código da sala"/><button className="join" disabled={busy} onClick={()=>runRoom('join')} aria-label="Entrar"><ArrowRight size={20}/></button></div>
        <small>Compartilhe o código com seus amigos para jogarem juntos.</small>
      </div>:<div className="panel">
        <div className="room-heading"><span className="section-label">SUA SALA</span><button className="leave" onClick={leave}><LogOut size={15}/> Sair</button></div>
        <div className="room-code">{room.code}</div>
        <button className="primary" onClick={copyCode}><Copy size={17}/> Copiar código do convite</button>
        <div className="players-title"><Users size={16}/> JOGADORES <b>{players.length}/2</b></div>
        <div className="player-list">{players.map(p=><div className="player" key={p.id}><span className="avatar">{p.nickname.slice(0,1).toUpperCase()}</span>{p.nickname}<span className="player-state">CONECTADO</span></div>)}</div>
        <p className="waiting">{players.length<2?'Esperando seu amigo entrar...':'Dois jogadores conectados! O jogo A Bomba será a próxima etapa.'}</p>
      </div>}
      {message&&<p className="notice" role="status">{message}</p>}
    </section>
    <section className="features"><div className="section-label">FEITO PARA JOGAR EM GRUPO</div><div className="feature-grid">
      <article><Users/><h3>Cada um no seu celular</h3><p>Sem precisar dividir a mesma tela ou estar no mesmo lugar.</p></article>
      <article><Radio/><h3>Partida sincronizada</h3><p>As ações e o andamento do jogo acompanham todos em tempo real.</p></article>
      <article><ShieldCheck/><h3>Salas por convite</h3><p>Entre usando um código e jogue com quem você convidar.</p></article>
    </div></section>
    <footer><span className="brand"><Gamepad2 size={17}/> PLAY<span className="accent">ROOM</span></span><span>PRIMEIRA VERSÃO EM CONSTRUÇÃO</span></footer>
  </main>;
}
