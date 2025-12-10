import { useState, useEffect } from "react";

const EMOJIS = ["👍", "❤️", "😂", "😮", "😢", "😡"];

export default function Chat({ currentUser }) {
  const [messages, setMessages] = useState(() =>
    JSON.parse(localStorage.getItem("chat") || "[]")
  );
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("chat", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    if ("Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  function sendMessage() {
    if (!text.trim()) return;

    if (editingId) {
      setMessages(prev =>
        prev.map(m =>
          m.id === editingId
            ? { ...m, text, date: new Date().toLocaleString() }
            : m
        )
      );
      setEditingId(null);
    } else {
      const newMsg = {
        id: crypto.randomUUID(),
        type: "text",
        text,
        username: currentUser.username,
        date: new Date().toLocaleString(),
        reactions: {},
        pinned: false, // 👈 добавлено поле
      };
      setMessages(prev => [...prev, newMsg]);

      if (Notification.permission === "granted") {
        new Notification(`Новое сообщение от ${currentUser.username}`, { body: text });
      }
    }

    setText("");
  }

  function deleteMessage(id) {
    if (!confirm("Удалить сообщение?")) return;
    setMessages(prev => prev.filter(m => m.id !== id));
  }

  function editMessage(msg) {
    setText(msg.text);
    setEditingId(msg.id);
  }

  // 📌 Toggle pin
  function togglePin(id) {
    setMessages(prev =>
      prev.map(m =>
        m.id === id ? { ...m, pinned: !m.pinned } : m
      )
    );
  }

  function toggleReaction(msgId, emoji) {
    setMessages(prev =>
      prev.map(m => {
        if (m.id !== msgId) return m;

        const reactions = { ...(m.reactions || {}) };

        if (!Array.isArray(reactions[emoji])) reactions[emoji] = [];

        if (reactions[emoji].includes(currentUser.username)) {
          reactions[emoji] = reactions[emoji].filter(u => u !== currentUser.username);
        } else {
          reactions[emoji].push(currentUser.username);
        }

        return { ...m, reactions };
      })
    );
  }

  // 📌 Закрепленные сообщения первыми
  const sortedMessages = [...messages].sort((a, b) => b.pinned - a.pinned);

  return (
    <div className="bg-gray-800 p-4 rounded max-w-3xl mx-auto flex flex-col">
      <div className="h-64 overflow-y-auto mb-4 space-y-2">
        {sortedMessages.map(m => {
          const reactions = m.reactions || {};
          return (
            <div
              key={m.id}
              className={`p-2 rounded flex flex-col ${
                m.pinned ? "bg-yellow-600/20 border border-yellow-500" : "bg-gray-700"
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-bold text-green-400">{m.username}: </span>
                  <span className="text-gray-200">{m.text}</span>

                  <div className="text-xs text-gray-400 flex items-center space-x-2">
                    <span>{m.date}</span>
                    {m.pinned && <span className="text-yellow-400">📌 Закреплено</span>}
                  </div>
                </div>

                <div className="space-x-1 flex-shrink-0">
                  <button
                    onClick={() => togglePin(m.id)}
                    className={`px-2 py-1 rounded text-xs ${
                      m.pinned ? "bg-yellow-500" : "bg-yellow-700"
                    }`}
                  >
                    {m.pinned ? "Unpin" : "Pin"}
                  </button>

                  {(currentUser.role === "admin" ||
                    currentUser.username === m.username) && (
                    <>
                      <button
                        onClick={() => editMessage(m)}
                        className="bg-blue-500 px-2 py-1 rounded text-xs"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteMessage(m.id)}
                        className="bg-red-500 px-2 py-1 rounded text-xs"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Реакции */}
              <div className="flex space-x-1 mt-1 flex-wrap">
                {EMOJIS.map(e => (
                  <button
                    key={e}
                    className={`px-2 py-1 rounded text-sm ${
                      Array.isArray(reactions[e]) &&
                      reactions[e].includes(currentUser.username)
                        ? "bg-green-500"
                        : "bg-gray-600"
                    }`}
                    onClick={() => toggleReaction(m.id, e)}
                  >
                    {e} {Array.isArray(reactions[e]) ? reactions[e].length : 0}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex space-x-2 mb-2">
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Введите сообщение"
          className="flex-1 p-2 rounded bg-gray-700 text-white"
          onKeyDown={e => {
            if (e.key === "Enter") sendMessage();
          }}
        />
        <button
          onClick={sendMessage}
          className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
        >
          {editingId ? "Сохранить" : "Отправить"}
        </button>
      </div>
    </div>
  );
}
