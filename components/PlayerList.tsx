type Props = {
  users: string[];
};

export default function PlayerList({
  users,
}: Props) {
  return (
    <div className="mb-6">
      <h2 className="font-bold mb-2">
        在线玩家：
      </h2>

      <div className="flex gap-2 flex-wrap">
        {users.map(
          (user, index) => (
            <div
              key={index}
              className="border px-3 py-1 rounded"
            >
              {user}
            </div>
          )
        )}
      </div>
    </div>
  );
}