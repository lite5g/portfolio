import { useEffect, useRef, useState } from "react";

export default function LiveStreamAdmin() {
  const videoRef = useRef(null);
  const [streaming, setStreaming] = useState(false);

  async function startStream() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      videoRef.current.srcObject = stream;
      setStreaming(true);
    } catch (err) {
      console.error("Ошибка доступа к камере:", err);
      alert("Не удалось получить доступ к камере и микрофону");
    }
  }

  function stopStream() {
    const stream = videoRef.current.srcObject;
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setStreaming(false);
  }

  useEffect(() => {
    return () => {
      stopStream();
    };
  }, []);

  return (
    <div className="max-w-xl mx-auto mt-10 bg-gray-800 p-6 rounded-xl">
      <h2 className="text-xl font-bold mb-4">Прямой эфир (Админ)</h2>
      <video ref={videoRef} autoPlay muted className="w-full rounded mb-4 bg-black"></video>
      {!streaming ? (
        <button
          onClick={startStream}
          className="w-full bg-green-500 hover:bg-green-600 p-2 rounded"
        >
          Начать эфир
        </button>
      ) : (
        <button
          onClick={stopStream}
          className="w-full bg-red-500 hover:bg-red-600 p-2 rounded"
        >
          Остановить эфир
        </button>
      )}
    </div>
  );
}
