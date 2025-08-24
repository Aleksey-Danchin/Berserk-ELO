import { useMemo, useState } from "react";
import { useAppStore } from "./useAppStore";
import { getChance } from "./utils";

export const ChanceCalculator = () => {
  const [player1, setPlayer1] = useState<Player | null>(null);
  const [player2, setPlayer2] = useState<Player | null>(null);

  const players = useAppStore((state) => state.players);
  const playersMap = useAppStore((state) => state.playersMap);
  const liders = useAppStore((state) => state.liders);

  const [chance1, chance2] = useMemo(() => {
    if (!player1 || !player2) return [50, 50];
    const rating1 = liders.find((l) => l[0] === player1.id)?.[1] ?? 1200;
    const rating2 = liders.find((l) => l[0] === player2.id)?.[1] ?? 1200;
    const [chance1] = getChance(rating1, rating2);
    const rounded = Math.round(chance1 * 100);

    return [rounded, 100 - rounded];
  }, [liders, player1, player2]);

  return (
    <div>
      <select
        value={player1?.id}
        onChange={(e) => setPlayer1(playersMap[e.target.value])}
      >
        <option defaultChecked>Choose player</option>

        {players.map((player) => {
          return (
            <option key={player.id} value={player.id}>
              {player.fullname}
            </option>
          );
        })}
      </select>
      <select
        value={player2?.id}
        onChange={(e) => setPlayer2(playersMap[e.target.value])}
      >
        <option defaultChecked>Choose player</option>

        {players.map((player) => {
          return (
            <option key={player.id} value={player.id}>
              {player.fullname}
            </option>
          );
        })}
      </select>
      {chance1} / {chance2}
    </div>
  );
};
