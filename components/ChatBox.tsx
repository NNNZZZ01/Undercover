type Props = {
  messages: string[];
  message: string;
  setMessage: (value: string) => void;
  sendMessage: () => void;
};

export default function ChatBox({
  messages,
  message,
  setMessage,
  sendMessage,
}: Props) {
  return (
    <div>
      <div className="border rounded p-4 h-80 overflow-y-auto mb-4">
        {messages.map(
          (msg, index) => (
            <div
              key={index}
              className="mb-2 border-b pb-1"
            >
              {msg}
            </div>
          )
        )}
      </div>

      <div className="flex gap-2">
        <input
          className="border p-2 flex-1 rounded"
          value={message}
          onChange={(e) =>
            setMessage(
              e.target.value
            )
          }
          placeholder="输入消息..."
        />

        <button
          onClick={sendMessage}
          className="bg-black text-white px-4 rounded"
        >
          发送
        </button>
      </div>
    </div>
  );
}