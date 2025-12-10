import { useState } from "react";
import VideoList from "./VideoList";
import PhotoList from "./PhotoList";
import Chat from "./Chat";

export default function Tabs() {
  const [active, setActive] = useState("video");

  return (
    <div className="max-w-3xl mx-auto mt-6">
      <div className="flex space-x-4 mb-4">
        <button
          onClick={() => setActive("video")}
          className={`px-4 py-2 rounded ${
            active === "video" ? "bg-green-500 text-white" : "bg-gray-700 text-gray-300"
          }`}
        >
          Видео
        </button>
        <button
          onClick={() => setActive("photo")}
          className={`px-4 py-2 rounded ${
            active === "photo" ? "bg-green-500 text-white" : "bg-gray-700 text-gray-300"
          }`}
        >
          Фото
        </button>
        <button
          onClick={() => setActive("chat")}
          className={`px-4 py-2 rounded ${
            active === "chat" ? "bg-green-500 text-white" : "bg-gray-700 text-gray-300"
          }`}
        >
          Общий чат
        </button>
      </div>

      <div>
        {active === "video" && <VideoList />}
        {active === "photo" && <PhotoList />}
        {active === "chat" && <Chat />}
      </div>
    </div>
  );
}
