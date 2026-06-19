# RiftStats

Dashboard de estatísticas de League of Legends. Busca de invocador por Riot ID + região e visualização de desempenho (visão geral, histórico, sinergia de dupla, assistente de draft e benchmark contra a média do elo).

O design completo (cores, tipografia, componentes e comportamentos) está documentado no handoff de design e deve ser seguido fielmente durante o desenvolvimento.

## Stack

- [Next.js 14](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com)
- [Recharts](https://recharts.org) (gráficos)
- [TanStack Query](https://tanstack.com/query) (estado e cache de dados)
- `clsx` + `tailwind-merge` (utilitários de classe)

## Como rodar

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Estrutura de pastas

```
src/
  app/
    layout.tsx
    page.tsx                        # Home / Busca
    player/
      [region]/
        [riotId]/
          page.tsx                  # Dashboard do jogador
          loading.tsx
  components/
    home/
      SearchBar.tsx
      RegionSelector.tsx
      RecentSearches.tsx
    dashboard/
      PlayerHeader.tsx
      TabBar.tsx
      tabs/
        OverviewTab.tsx
        HistoryTab.tsx
        DuoTab.tsx
        DraftTab.tsx
        BenchmarkTab.tsx
    shared/
      ShareModal.tsx
      ProgressBar.tsx
      ChampionIcon.tsx
      RankBadge.tsx
  lib/
    types/
      index.ts                      # Tipos da Riot API e domínio
    api/
      client.ts                     # Camada de dados (mock → backend)
      mock-data.ts                  # Dados estáticos para desenvolvimento
    utils/
      index.ts                      # Helpers: formatKDA, timeAgo, etc.
  styles/
    globals.css
```
