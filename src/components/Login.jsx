import { useState } from "react";

export default function Login({ onLogin }) {
  const [password, setPassword] = useState("");

  function handleLogin() {
    if (password === "Shohrux123") {
      onLogin();
    } else {
      alert("Неверный пароль!");
    }
  }

  return (
    <div className="flex justify-center mt-20">
      <div className="bg-gray-800 p-6 rounded-xl w-80">
        <h2 className="text-xl mb-4 font-bold text-center">Вход Админа</h2>
        <input
          type="password"
          placeholder="Пароль"
          className="w-full p-2 rounded bg-gray-700 mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 hover:bg-blue-600 p-2 rounded text-white"
        >
          Войти
        </button>
      </div>
    </div>
  );
}
