export const players: Player[] = [
  { id: 1, fullname: "Player 001", startRating: 1200 },
  { id: 2, fullname: "Player 002", startRating: 1200 },
  { id: 3, fullname: "Player 003", startRating: 1200 },
  { id: 4, fullname: "Player 004", startRating: 1200 },
  { id: 5, fullname: "Player 005", startRating: 1200 },
  { id: 6, fullname: "Player 006", startRating: 1200 },
  { id: 7, fullname: "Player 007", startRating: 1200 },
];

export const tournaments: Tournament[] = [
  {
    id: 1,
    date: new Date(2000, 0, 0),
    name: "Tournament 001",
    description: "Tournament 001 description.",
    judges: ["Chief Judge"],
    location: "Zelenograd city, 1824",
    сhiefJudge: "Chief Judge",
    scale: 400,
  },

  {
    id: 2,
    date: new Date(2000, 0, 0),
    name: "Tournament 001",
    description: "Tournament 001 description.",
    judges: ["Chief Judge"],
    location: "Zelenograd city, 1824",
    сhiefJudge: "Chief Judge",
    scale: 400,
  },

  {
    id: 3,
    date: new Date(2000, 0, 0),
    name: "Tournament 001",
    description: "Tournament 001 description.",
    judges: ["Chief Judge"],
    location: "Zelenograd city, 1824",
    сhiefJudge: "Chief Judge",
    scale: 400,
  },

  {
    id: 4,
    date: new Date(2000, 0, 0),
    name: "Tournament 001",
    description: "Tournament 001 description.",
    judges: ["Chief Judge"],
    location: "Zelenograd city, 1824",
    сhiefJudge: "Chief Judge",
    scale: 400,
  },
];

export const matches: Match[] = [
  { tournamentId: 1, judge: "Chief Judge", playersIds: [1, 2], result: 1 },
  { tournamentId: 1, judge: "Chief Judge", playersIds: [3, 4], result: 1 },
  { tournamentId: 1, judge: "Chief Judge", playersIds: [5, 6], result: 0.5 },
  { tournamentId: 1, judge: "Chief Judge", playersIds: [2, 4], result: 1 },
  { tournamentId: 1, judge: "Chief Judge", playersIds: [1, 6], result: 1 },
  { tournamentId: 1, judge: "Chief Judge", playersIds: [3, 5], result: 0.5 },
  { tournamentId: 1, judge: "Chief Judge", playersIds: [1, 3], result: 0 },
  { tournamentId: 1, judge: "Chief Judge", playersIds: [2, 5], result: 1 },
  { tournamentId: 1, judge: "Chief Judge", playersIds: [4, 6], result: 0.5 },

  // { tournamentId: 2, judge: "Chief Judge", playersIds: [1, 2], result: 0.5 },
  // { tournamentId: 2, judge: "Chief Judge", playersIds: [3, 4], result: 0 },
  // { tournamentId: 2, judge: "Chief Judge", playersIds: [5, 6], result: 1 },
  // { tournamentId: 2, judge: "Chief Judge", playersIds: [2, 4], result: 1 },
  // { tournamentId: 2, judge: "Chief Judge", playersIds: [1, 6], result: 0 },
  // { tournamentId: 2, judge: "Chief Judge", playersIds: [3, 5], result: 0.5 },
  // { tournamentId: 2, judge: "Chief Judge", playersIds: [1, 3], result: 0.5 },
  // { tournamentId: 2, judge: "Chief Judge", playersIds: [2, 5], result: 0 },
  // { tournamentId: 2, judge: "Chief Judge", playersIds: [4, 6], result: 1 },

  // { tournamentId: 3, judge: "Chief Judge", playersIds: [1, 2], result: 1 },
  // { tournamentId: 3, judge: "Chief Judge", playersIds: [3, 4], result: 1 },
  // { tournamentId: 3, judge: "Chief Judge", playersIds: [5, 6], result: 1 },
  // { tournamentId: 3, judge: "Chief Judge", playersIds: [2, 4], result: 0.5 },
  // { tournamentId: 3, judge: "Chief Judge", playersIds: [1, 6], result: 0 },
  // { tournamentId: 3, judge: "Chief Judge", playersIds: [3, 5], result: 0 },
  // { tournamentId: 3, judge: "Chief Judge", playersIds: [1, 3], result: 0 },
  // { tournamentId: 3, judge: "Chief Judge", playersIds: [2, 5], result: 0 },
  // { tournamentId: 3, judge: "Chief Judge", playersIds: [4, 6], result: 0 },

  // { tournamentId: 4, judge: "Chief Judge", playersIds: [5, 7], result: 0 },
  // { tournamentId: 4, judge: "Chief Judge", playersIds: [3, 7], result: 0 },
  // { tournamentId: 4, judge: "Chief Judge", playersIds: [3, 5], result: 1 },
];
