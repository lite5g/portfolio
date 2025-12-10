import { useState, useEffect } from "react";

export default function AdminPanel({ currentUser }) {
  const [activeTab, setActiveTab] = useState("video"); // video | photo
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const [videos, setVideos] = useState(() =>
    JSON.parse(localStorage.getItem("videos") || "[]")
  );
  const [photos, setPhotos] = useState(() =>
    JSON.parse(localStorage.getItem("photos") || "[]")
  );

  useEffect(() => {
    localStorage.setItem("videos", JSON.stringify(videos));
  }, [videos]);

  useEffect(() => {
    localStorage.setItem("photos", JSON.stringify(photos));
  }, [photos]);

  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = err => reject(err);
    });
  }

  async function handleUpload() {
    if (!title && !file && !editingId) return alert("Введите название и выберите файл!");

    const base64 = file ? await fileToBase64(file) : null;

    const newItem = {
      id: editingId || Date.now(),
      title,
      description,
      url: base64,
      date: new Date().toISOString(),
      username: currentUser.username
    };

    if (activeTab === "video") {
      if (editingId) {
        setVideos(prev => prev.map(v => v.id === editingId ? {...v, ...newItem, url: base64 || v.url} : v));
        setEditingId(null);
      } else {
        setVideos(prev => [newItem, ...prev]);
      }
    } else {
      if (editingId) {
        setPhotos(prev => prev.map(p => p.id === editingId ? {...p, ...newItem, url: base64 || p.url} : p));
        setEditingId(null);
      } else {
        setPhotos(prev => [newItem, ...prev]);
      }
    }

    setTitle("");
    setDescription("");
    setFile(null);
    alert(`${activeTab === "video" ? "Видео" : "Фото"} сохранено!`);
  }

  function handleEdit(item) {
    setEditingId(item.id);
    setTitle(item.title);
    setDescription(item.description || "");
    setFile(null);
  }

  function handleDelete(itemId) {
    if (!confirm("Удалить?")) return;
    if (activeTab === "video") {
      setVideos(prev => prev.filter(v => v.id !== itemId));
    } else {
      setPhotos(prev => prev.filter(p => p.id !== itemId));
    }
  }

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-gray-800 rounded-xl">
      <h2 className="text-xl font-bold mb-4">Панель Админа</h2>

      <div className="flex space-x-2 mb-4">
        <button
          onClick={() => setActiveTab("video")}
          className={`px-4 py-2 rounded ${activeTab==="video"?"bg-green-500 text-white":"bg-gray-700 text-gray-300"}`}
        >
          Видео
        </button>
        <button
          onClick={() => setActiveTab("photo")}
          className={`px-4 py-2 rounded ${activeTab==="photo"?"bg-green-500 text-white":"bg-gray-700 text-gray-300"}`}
        >
          Фото
        </button>
      </div>

      <input
        type="text"
        placeholder="Название"
        className="w-full p-2 rounded bg-gray-700 mb-3"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Описание"
        className="w-full p-2 rounded bg-gray-700 mb-3"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <input
        type="file"
        accept={activeTab==="video"?"video/*":"image/*"}
        className="w-full p-2 rounded bg-gray-700 mb-3"
        onChange={e => setFile(e.target.files[0])}
      />
      <button
        onClick={handleUpload}
        className="w-full bg-green-500 hover:bg-green-600 p-2 rounded mb-4"
      >
        {editingId ? "Сохранить" : `Добавить ${activeTab==="video"?"Видео":"Фото"}`}
      </button>

      <div className="mt-6">
        <h3 className="font-bold mb-2">Все {activeTab==="video"?"видео":"фото"}</h3>
        {(activeTab==="video"?videos:photos).map(item => (
          <div key={item.id} className="bg-gray-700 p-2 rounded mb-2 flex justify-between items-center">
            <div>
              <p className="font-bold">{item.title}</p>
              {item.description && <p className="text-gray-300 text-sm">{item.description}</p>}
              <p className="text-sm text-gray-400">Автор: {item.username}</p>
            </div>
            <div className="space-x-2">
              <button onClick={()=>handleEdit(item)} className="bg-yellow-500 px-2 py-1 rounded">Редактировать</button>
              <button onClick={()=>handleDelete(item.id)} className="bg-red-500 px-2 py-1 rounded">Удалить</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
