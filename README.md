# npwd_stats

NPWD phone app for Stats, including the existing `pvp-killfeed-stats` leaderboard.

## Install

1. Keep this resource in `[nd-pvp]`.
2. Start it before `npwd`:

```cfg
ensure npwd_stats
ensure npwd
```

3. Add `npwd_stats` to the NPWD `apps` list.

The app reads `pvp_stats:server:getLeaderboard` and `pvp_stats:server:getPlayerStats`. `/pvpranks` and `/pvpstats` stay available.

## Build

```bash
cd npwd_stats
npm install
npm run build
```
