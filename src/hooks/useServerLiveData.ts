import { useState, useEffect, useCallback, useRef } from 'react';
import type { ServerCard, ServerLiveData } from '@/types';

interface ServerWithLiveData extends ServerCard {
  liveData: ServerLiveData;
  loading: boolean;
}

async function fetchSingleServer(
  server: ServerCard,
  retries = 1,
): Promise<{ id: string; online: boolean; players: number; maxPlayers: number }> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(
        `https://frontend.cfx-services.net/api/servers/single/${server.cfxEndpoint}`,
        { signal: AbortSignal.timeout(8000) },
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const sv = data?.Data;

      const online = sv != null && Array.isArray(sv.players);
      return {
        id: server.id,
        online,
        players: online ? sv.clients : 0,
        maxPlayers: online ? sv.sv_maxclients ?? sv.svMaxclients ?? 0 : 0,
      };
    } catch (err) {
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 1000));
        continue;
      }
      throw err;
    }
  }
  throw new Error('unreachable');
}

export function useServerLiveData(servers: ServerCard[]) {
  const prevRef = useRef<ServerWithLiveData[] | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const [serverStates, setServerStates] = useState<ServerWithLiveData[]>(
    servers.map((s) => ({
      ...s,
      liveData: { online: false, players: 0, maxPlayers: 0 },
      loading: true,
    })),
  );

  const fetchAll = useCallback(async () => {
    setRefreshing(true);
    setServerStates((prev) => {
      prevRef.current = prev;
      return prev.map((s) => ({ ...s, loading: true }));
    });

    // Fetch servers one-by-one sequentially to avoid rate limiting / failures
    for (const server of servers) {
      const result = await fetchSingleServer(server, 1).catch(() => null);

      setServerStates((prev) => {
        if (!result) {
          // Fetch failed — keep previous data if it was online
          const prevState = prevRef.current?.find((p) => p.id === server.id);
          if (prevState?.liveData.online) {
            return prev.map((s) => (s.id === server.id ? { ...prevState, loading: false } : s));
          }
          return prev.map((s) => (s.id === server.id ? { ...s, loading: false } : s));
        }

        return prev.map((s) =>
          s.id === server.id
            ? {
                ...s,
                liveData: {
                  online: result.online,
                  players: result.players,
                  maxPlayers: result.maxPlayers,
                },
                loading: false,
              }
            : s,
        );
      });

      // Small delay between each request to be gentle
      await new Promise((r) => setTimeout(r, 300));
    }

    setRefreshing(false);
  }, [servers]);

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 60000);
    return () => clearInterval(interval);
  }, [fetchAll]);

  return { serverStates, refresh: fetchAll, refreshing };
}
