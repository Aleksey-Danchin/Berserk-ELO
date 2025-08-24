import { isEqual } from "lodash";
import { immer } from "zustand/middleware/immer";
import { getPlayersRatingsMap, getTournamentInfluenceses } from "./utils";
import { createWithEqualityFn } from "zustand/traditional";

export type AppStore = {
  players: Player[];
  playersMap: Record<string, Player>;
  tournaments: Tournament[];
  matches: Match[];
  influences: TournamentInfluence[];
  liders: [number, number][];

  initState: (data: {
    players: Player[];
    tournaments: Tournament[];
    matches: Match[];
  }) => void;
};

export const useAppStore = createWithEqualityFn<AppStore>()(
  immer((set) => ({
    players: [],
    playersMap: {},
    tournaments: [],
    matches: [],
    influences: [],
    liders: [],

    initState(data) {
      const { matches, players, tournaments } = data;

      const influences = getTournamentInfluenceses({
        matches,
        players,
        tournaments,
      });

      const prm = getPlayersRatingsMap({
        players,
        tournamentInfluenceses: influences,
      });

      const positions: { player: Player; rating: number }[] = [];
      const playersMap = Object.fromEntries(players.map((p) => [p.id, p]));
      for (const playerId of Object.keys(prm)) {
        const player = playersMap[playerId];
        const rating = prm[playerId];
        if (!player || !rating) continue;
        positions.push({ player, rating });
      }

      const liders = Object.values(positions)
        .map((p) => [p.player.id, p.rating] as [number, number])
        .toSorted((a, b) => b[1] - a[1]);

      set({
        players,
        playersMap,
        matches,
        tournaments,
        influences,
        liders,
      });
    },
  })),

  isEqual
);
