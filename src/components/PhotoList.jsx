import { useState } from "react";

export function PhotoList({ currentUser }) {
  const [photos, setPhotos] = useState(() =>
    JSON.parse(localStorage.getItem("photos") || "[]")
  );

  const [comments, setComments] = useState(() =>
    JSON.parse(localStorage.getItem("photoComments") || "[]")
  );

  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [editingDesc, setEditingDesc] = useState("");

  const addComment = (photoId, text, setInput) => {
    if (!text.trim()) return;
    const newComment = {
      id: crypto.randomUUID(),
      itemId: photoId,
      text,
      username: currentUser.username,
      date: new Date().toLocaleString(),
    };
    const updated = [...comments, newComment];
    setComments(updated);
    localStorage.setItem("photoComments", JSON.stringify(updated));
    setInput("");
  };

  const handleDeleteComment = id => {
    const updated = comments.filter(c => c.id !== id);
    setComments(updated);
    localStorage.setItem("photoComments", JSON.stringify(updated));
  };

  const handleDeletePhoto = id => {
    if (!confirm("Удалить фото?")) return;
    const updated = photos.filter(p => p.id !== id);
    setPhotos(updated);
    localStorage.setItem("photos", JSON.stringify(updated));
  };

  const startEdit = photo => {
    setEditingId(photo.id);
    setEditingTitle(photo.title);
    setEditingDesc(photo.description || "");
  };

  const saveEdit = () => {
    const updated = photos.map(p =>
      p.id === editingId ? { ...p, title: editingTitle, description: editingDesc } : p
    );
    setPhotos(updated);
    localStorage.setItem("photos", JSON.stringify(updated));
    setEditingId(null);
  };

  return (
    <div className="max-w-5xl mx-auto mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {photos.length === 0 && <p className="text-gray-400 col-span-3">Пока нет фото</p>}
      {photos.map(p => (
        <div key={p.id} className="bg-gray-800 rounded shadow p-2 flex flex-col">
          {editingId === p.id ? (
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
              <img
                src={p.url}
                alt={p.title}
                className="w-full h-48 object-cover rounded mb-2"
              />
              <p className="text-gray-200 font-bold">{p.title}</p>
              {p.description && <p className="text-gray-300 text-sm mb-2">{p.description}</p>}
              <p className="text-gray-400 text-xs mb-2">Автор: {p.username}</p>
            </>
          )}

          {currentUser.role === "admin" && editingId !== p.id && (
            <div className="flex space-x-2 mb-2">
              <button onClick={() => startEdit(p)} className="bg-yellow-500 px-2 py-1 rounded text-sm">
                Редактировать
              </button>
              <button onClick={() => handleDeletePhoto(p.id)} className="bg-red-500 px-2 py-1 rounded text-sm">
                Удалить
              </button>
            </div>
          )}

          <PhotoCommentInput photoId={p.id} addComment={addComment} currentUser={currentUser} comments={comments} handleDeleteComment={handleDeleteComment} />
        </div>
      ))}
    </div>
  );
}

function PhotoCommentInput({ photoId, addComment, currentUser, comments, handleDeleteComment }) {
  const [input, setInput] = useState("");

  return (
    <div className="flex flex-col mt-1">
      {comments && comments.filter(c => c.itemId === photoId).map(c => (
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
      <div className="flex mt-1 space-x-1">
        <input
          type="text"
          placeholder="Написать комментарий"
          className="flex-1 p-1 rounded bg-gray-700 text-white text-sm"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if(e.key === "Enter") addComment(photoId, input, setInput) }}
        />
        <button
          onClick={() => addComment(photoId, input, setInput)}
          className="bg-green-500 px-2 py-1 rounded text-sm"
        >
          Отправить
        </button>
      </div>
    </div>
  );
}
