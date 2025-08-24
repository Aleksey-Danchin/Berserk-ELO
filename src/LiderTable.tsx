import { useAppStore } from "./useAppStore";

export const LiderTable = () => {
  const liders = useAppStore((state) => state.liders);
  const playersMap = useAppStore((state) => state.playersMap);

  return (
    <table className="table-auto">
      <thead>
        <tr>
          <td className="px-5">Место</td>
          <td className="px-5">Игрок</td>
          <td className="px-5">Очки ELO</td>
        </tr>
      </thead>

      <tbody>
        {liders.map(([playerId, rating], i) => {
          const player = playersMap[playerId];

          return (
            <tr key={playerId} className="hover:bg-sky-100 cursor-pointer">
              <td className="text-center">{i + 1}</td>
              <td className="text-center">{player.fullname}</td>
              <td className="text-center" title={rating.toFixed(3)}>
                {rating.toFixed(0)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
