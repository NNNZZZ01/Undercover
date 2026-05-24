type Props = {
  username: string;

  roomId: string;

  setUsername: (
    value: string
  ) => void;

  setRoomId: (
    value: string
  ) => void;

  joinRoom: () => void;
};

export default function JoinRoom({
  username,
  roomId,
  setUsername,
  setRoomId,
  joinRoom,
}: Props) {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        谁是卧底
      </h1>

      <div className="flex flex-col gap-4 max-w-sm">
        <input
          className="border p-2 rounded"
          placeholder="输入昵称"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <input
          className="border p-2 rounded"
          placeholder="输入房间号"
          value={roomId}
          onChange={(e) =>
            setRoomId(e.target.value)
          }
        />

        <button
          onClick={joinRoom}
          className="bg-black text-white p-2 rounded"
        >
          加入房间
        </button>
      </div>
    </div>
  );
}