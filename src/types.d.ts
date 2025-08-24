type Player = { id: number; fullname: string; startRating: number };

type Tournament = {
  id: number;
  date: Date;
  location: string;
  name: string;
  description: string;
  сhiefJudge: string;
  judges: string[];
  scale: number;
};

type Match = {
  tournamentId: number;
  judge: string;
  playersIds: [number, number];
  result: 0 | 0.5 | 1;
};

type TournamentInfluence = {
  tournamentId: number;
  playerId: number;
  matchesBefore: number;
  matchesTournament: number;
  k: number;
  ratingBeforeTournament: number;
  ratingDifference: number;
  ratingAfterTournament: number;
};
