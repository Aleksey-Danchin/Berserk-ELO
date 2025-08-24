export const getTournamentInfluenceses = ({
  matches,
  players,
  tournaments,
}: {
  players: Player[];
  tournaments: Tournament[];
  matches: Match[];
}): TournamentInfluence[] => {
  const tisr: TournamentInfluence[] = [];

  const ratingsMap: Record<string, number> = {};
  const matchesBeforeMap: Record<string, number> = {};
  for (const player of players) {
    ratingsMap[player.id] = player.startRating;
    matchesBeforeMap[player.id] = 0;
  }

  tournaments = tournaments.toSorted((a, b) => a.id - b.id);

  for (const tournament of tournaments) {
    const tis: TournamentInfluence[] = [];
    const tms = getTournamentMatches(tournament, matches);
    const tps = getMatchesPlayers(tms, players);

    for (const player of tps) {
      const pms = getPlayerMatches(player, tms);
      const matchesBefore = matchesBeforeMap[player.id];
      const ratingBeforeTournament = ratingsMap[player.id];
      const k = getRatio(matchesBefore, ratingBeforeTournament);

      let ratingDifference = 0;

      for (const opponent of tps) {
        if (opponent === player) continue;
        const oms = getPlayerMatches(opponent, pms);
        if (oms.length === 0) continue;

        const [chanceA] = getChance(
          ratingsMap[player.id],
          ratingsMap[opponent.id],
          tournament.scale
        );

        for (const matche of oms) {
          const playerResult =
            matche.playersIds[0] === player.id
              ? matche.result
              : 1 - matche.result;

          ratingDifference += k * (playerResult - chanceA);
        }
      }

      const ratingAfterTournament = ratingBeforeTournament + ratingDifference;

      const ti: TournamentInfluence = {
        tournamentId: tournament.id,
        playerId: player.id,
        matchesBefore,
        matchesTournament: pms.length,
        k,
        ratingBeforeTournament,
        ratingDifference,
        ratingAfterTournament,
      };

      tis.push(ti);
    }

    for (const ti of tis) {
      ratingsMap[ti.playerId] = ti.ratingAfterTournament;
      matchesBeforeMap[ti.playerId] += ti.matchesTournament;
    }

    tisr.push(...tis);
  }

  return tisr;
};

export const getPlayersRatingsMap = ({
  players,
  tournamentInfluenceses,
}: {
  players: Player[];
  tournamentInfluenceses: TournamentInfluence[];
}) => {
  const ratingAfterTournamentMap: Record<string, [number, number]> = {};

  for (const ti of tournamentInfluenceses) {
    if (!Object.hasOwn(ratingAfterTournamentMap, ti.playerId)) {
      ratingAfterTournamentMap[ti.playerId] = [0, 0];
    }

    if (ratingAfterTournamentMap[ti.playerId][0] < ti.tournamentId) {
      ratingAfterTournamentMap[ti.playerId] = [
        ti.tournamentId,
        ti.ratingAfterTournament,
      ];
    }
  }

  const prm: Record<string, number> = {};

  for (const player of players) {
    prm[player.id] = Object.hasOwn(ratingAfterTournamentMap, player.id)
      ? ratingAfterTournamentMap[player.id][1]
      : player.startRating;
  }

  return prm;
};

export const getTournamentMatches = (
  tournament: Tournament,
  matches: Match[]
) => matches.filter((matche) => matche.tournamentId === tournament.id);

export const getMatchesPlayers = (matches: Match[], players: Player[]) => {
  const playersIds = new Set<number>();
  for (const matche of matches) {
    playersIds.add(matche.playersIds[0]);
    playersIds.add(matche.playersIds[1]);
  }
  return players.filter((player) => playersIds.has(player.id));
};

export const getPlayerMatches = (player: Player, matches: Match[]) => {
  return matches.filter((match) => match.playersIds.includes(player.id));
};

export const getChance = (
  ratingA: number,
  ratingB: number,
  scale: number = 400
): [number, number] => {
  const chanceA = 1 / (1 + 10 ** ((ratingB - ratingA) / scale));
  return [chanceA, 1 - chanceA];
};

export const getRatio = (matchesNumber: number, rating: number) => {
  if (matchesNumber <= 30) return 30;
  if (matchesNumber <= 100) return 20;
  if (rating < 2400) return 20;
  return 10;
};
