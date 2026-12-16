# Play Room

Plataforma web multiplayer para pessoas em locais diferentes jogarem simultaneamente, cada uma em seu próprio celular.

## Primeiro MVP
- Criar sala e compartilhar código/link.
- Entrar em sala existente.
- Presença dos jogadores.
- Estado da partida sincronizado pelo servidor.
- Primeiro jogo: A Bomba (2 jogadores).

## Stack planejada
- React + Vite
- Supabase (Auth, Postgres e Realtime)
- Vercel (deploy)

## Segurança
Nunca commitar chaves privadas, tokens ou credenciais. Configurar variáveis de ambiente no provedor de hospedagem.

## Desenvolvimento
```bash
npm install
npm run dev
```

O backend multiplayer será conectado após a validação do projeto Supabase e das variáveis de ambiente.
