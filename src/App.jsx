import { useState } from "react";
import Auth from "./components/Auth";
import AdminPanel from "./components/AdminPanel";
import { VideoList } from "./components/VideoList";
import { PhotoList } from "./components/PhotoList";
import Chat from "./components/Chat";

export default function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || null
  );
  const [activeTab, setActiveTab] = useState("video");
  const [allUsers, setAllUsers] = useState(
    JSON.parse(localStorage.getItem("users") || "[]")
  );

  if (!user) return <Auth setUser={setUser} />;

  // Удаление пользователя (не админа)
  function deleteUser(username) {
    if (username === "Admin") return alert("Нельзя удалить админа!");
    if (!confirm(`Удалить аккаунт ${username}?`)) return;
    const updatedUsers = allUsers.filter(u => u.username !== username);
    setAllUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    if (username === user.username) {
      localStorage.removeItem("currentUser");
      setUser(null);
    }
  }

  // Изменение роли пользователя (не админа)
  function changeRole(username, newRole) {
    if (username === "Admin") return alert("Нельзя изменить роль админа!");
    const updatedUsers = allUsers.map(u =>
      u.username === username ? { ...u, role: newRole } : u
    );
    setAllUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  }

  const roles = [
    "admin",
    "moderator_chat",
    "moderator_media",
    "moderator_users",
    "user"
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 flex flex-col">
      {/* Навигация */}
      <div className="flex flex-wrap justify-between items-center mb-4 gap-2">
        <div className="flex flex-wrap gap-2">
          {(user.role === "admin" || user.role === "moderator_users") && (
            <button
              onClick={() => setActiveTab("users")}
              className={`px-4 py-2 rounded text-sm sm:text-base ${
                activeTab === "users" ? "bg-green-500" : "bg-gray-700"
              }`}
            >
              Все аккаунты
            </button>
          )}

          <button
            onClick={() => setActiveTab("video")}
            className={`px-4 py-2 rounded text-sm sm:text-base ${
              activeTab === "video" ? "bg-green-500" : "bg-gray-700"
            }`}
          >
            Видео
          </button>

          <button
            onClick={() => setActiveTab("photo")}
            className={`px-4 py-2 rounded text-sm sm:text-base ${
              activeTab === "photo" ? "bg-green-500" : "bg-gray-700"
            }`}
          >
            Фото
          </button>

          <button
            onClick={() => setActiveTab("chat")}
            className={`px-4 py-2 rounded text-sm sm:text-base ${
              activeTab === "chat" ? "bg-green-500" : "bg-gray-700"
            }`}
          >
            Чат
          </button>

          {user.role === "admin" && (
            <button
              onClick={() => setActiveTab("admin")}
              className={`px-4 py-2 rounded text-sm sm:text-base ${
                activeTab === "admin" ? "bg-green-500" : "bg-gray-700"
              }`}
            >
              Админка
            </button>
          )}
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("currentUser");
            setUser(null);
          }}
          className="bg-red-500 px-4 py-2 rounded text-sm sm:text-base mt-2 sm:mt-0"
        >
          Выйти
        </button>
      </div>

      {/* Контент */}
      <div className="flex-1 overflow-auto">
        {activeTab === "admin" && user.role === "admin" && (
          <AdminPanel currentUser={user} />
        )}

        {activeTab === "video" && <VideoList currentUser={user} />}
        {activeTab === "photo" && <PhotoList currentUser={user} />}
        {activeTab === "chat" && <Chat currentUser={user} />}

        {activeTab === "users" &&
          (user.role === "admin" || user.role === "moderator_users") && (
            <div className="max-w-3xl mx-auto bg-gray-800 p-4 rounded shadow">
              <h2 className="text-xl font-bold mb-2">Все аккаунты</h2>
              {allUsers.length === 0 ? (
                <p className="text-gray-400">Пока нет пользователей</p>
              ) : (
                <ul className="space-y-2">
                  {allUsers.map(u => (
                    <li
                      key={u.username}
                      className="flex justify-between items-center bg-gray-700 p-2 rounded"
                    >
                      <span>{u.username}</span>
                      <span className="text-gray-300">{u.role}</span>
                      <div className="flex gap-2">
                        {user.role === "admin" && (
                          <select
                            value={u.role}
                            onChange={e =>
                              changeRole(u.username, e.target.value)
                            }
                            className="bg-gray-600 text-white rounded px-1"
                          >
                            {roles.map(r => (
                              <option key={r} value={r}>
                                {r}
                              </option>
                            ))}
                          </select>
                        )}
                        {(user.role === "admin" ||
                          user.role === "moderator_users") && (
                          <button
                            onClick={() => deleteUser(u.username)}
                            className="bg-red-500 px-2 py-1 rounded text-xs"
                          >
                            Удалить
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
      </div>
    </div>
  );
}
