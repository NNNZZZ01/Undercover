type Props = {
  role: string;
  word: string;
  startGame: () => void;
};

export default function GameInfo({
  role,
  word,
  startGame,
}: Props) {
  return (
    <div className="mb-6">
      <div className="border p-4 rounded mb-4">
        <h2 className="font-bold">
          你的身份：
        </h2>

        <div className="mb-2">
          {role || "未开始"}
        </div>

        <h2 className="font-bold">
          你的词语：
        </h2>

        <div>
          {word || "未开始"}
        </div>
      </div>

      <button
        onClick={startGame}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        开始游戏
      </button>
    </div>
  );
}