import { useState } from "react";

export function VideoList({ currentUser }) {
  const [videos, setVideos] = useState(() =>
    JSON.parse(localStorage.getItem("videos") || "[]")
  );

  const [comments, setComments] = useState(() =>
    JSON.parse(localStorage.getItem("videoComments") || "[]")
  );

  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [editingDesc, setEditingDesc] = useState("");

  // Добавление комментария
  const addComment = (videoId, text, setInput) => {
    if (!text.trim()) return;
    const newComment = {
      id: crypto.randomUUID(),
      itemId: videoId,
      text,
      username: currentUser.username,
      date: new Date().toLocaleString(),
    };
    const updated = [...comments, newComment];
    setComments(updated);
    localStorage.setItem("videoComments", JSON.stringify(updated));
    setInput("");
  };

  // Удаление комментария
  const handleDeleteComment = id => {
    const updated = comments.filter(c => c.id !== id);
    setComments(updated);
    localStorage.setItem("videoComments", JSON.stringify(updated));
  };

  // Удаление видео
  const handleDeleteVideo = id => {
    if (!confirm("Удалить видео?")) return;
    const updated = videos.filter(v => v.id !== id);
    setVideos(updated);
    localStorage.setItem("videos", JSON.stringify(updated));
  };

  // Начало редактирования
  const startEdit = video => {
    setEditingId(video.id);
    setEditingTitle(video.title);
    setEditingDesc(video.description || "");
  };

  // Сохранение редактирования
  const saveEdit = () => {
    const updated = videos.map(v =>
      v.id === editingId ? { ...v, title: editingTitle, description: editingDesc } : v
    );
    setVideos(updated);
    localStorage.setItem("videos", JSON.stringify(updated));
    setEditingId(null);
  };

  return (
    <div className="max-w-5xl mx-auto mt-6 space-y-4">
      {videos.length === 0 && <p className="text-gray-400">Пока нет видео</p>}
      {videos.map(v => (
        <div key={v.id} className="bg-gray-800 rounded shadow p-4 flex flex-col">
          {editingId === v.id ? (
            <>
              <input
                className="mb-1 p-1 rounded bg-gray-700 text-white"
                value={editingTitle}
                onChange={e => setEditingTitle(e.target.value)}
              />
              <input
                className="mb-2 p-1 rounded bg-gray-700 text-white"
                value={editingDesc}
                onChange={e => setEditingDesc(e.target.value)}
              />
              <button
                onClick={saveEdit}
                className="bg-green-500 px-2 py-1 rounded mb-2"
              >
                Сохранить
              </button>
            </>
          ) : (
            <>
              <video src={v.url} controls className="w-full h-48 object-cover rounded mb-2" />
              <h3 className="text-gray-200 font-bold mb-1">{v.title}</h3>
              {v.description && <p className="text-gray-300 text-sm mb-2">{v.description}</p>}
              <p className="text-gray-400 text-xs mb-2">Автор: {v.username}</p>
            </>
          )}

          {currentUser.role === "admin" && editingId !== v.id && (
            <div className="flex space-x-2 mb-2">
              <button onClick={() => startEdit(v)} className="bg-yellow-500 px-2 py-1 rounded text-sm">
                Редактировать
              </button>
              <button onClick={() => handleDeleteVideo(v.id)} className="bg-red-500 px-2 py-1 rounded text-sm">
                Удалить
              </button>
            </div>
          )}

          <div className="flex flex-col mt-2">
            {comments.filter(c => c.itemId === v.id).map(c => (
              <div key={c.id} className="flex justify-between items-start bg-gray-700 p-1 rounded mb-1">
                <div>
                  <span className="font-bold text-green-400">{c.username}: </span>
                  <span className="text-gray-200">{c.text}</span>
                  <div className="text-xs text-gray-400">{c.date}</div>
                </div>
                {(currentUser.role === "admin" || currentUser.username === c.username) && (
                  <button
                    onClick={() => handleDeleteComment(c.id)}
                    className="bg-red-500 px-2 py-1 rounded text-xs ml-2"
                  >
                    Удалить
                  </button>
                )}
              </div>
            ))}
            <VideoCommentInput videoId={v.id} addComment={addComment} />
          </div>
        </div>
      ))}
    </div>
  );
}

function VideoCommentInput({ videoId, addComment }) {
  const [input, setInput] = useState("");

  return (
    <div className="flex mt-1 space-x-1">
      <input
        type="text"
        placeholder="Написать комментарий"
        className="flex-1 p-1 rounded bg-gray-700 text-white text-sm"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => { if(e.key === "Enter") addComment(videoId, input, setInput) }}
      />
      <button
        onClick={() => addComment(videoId, input, setInput)}
        className="bg-green-500 px-2 py-1 rounded text-sm"
      >
        Отправить
      </button>
    </div>
  );
}
