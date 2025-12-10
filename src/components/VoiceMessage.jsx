import { useState, useRef } from "react";

export default function VoiceMessage({ currentUser, onSend }) {
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const startRecording = async () => {
    if (!navigator.mediaDevices) return alert("Ваш браузер не поддерживает запись аудио");

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorderRef.current = new MediaRecorder(stream);
    audioChunksRef.current = [];

    mediaRecorderRef.current.ondataavailable = e => {
      audioChunksRef.current.push(e.data);
    };

    mediaRecorderRef.current.onstop = () => {
      const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
    };

    mediaRecorderRef.current.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setRecording(false);
  };

  const sendAudio = () => {
    if (!audioUrl) return;
    const newMessage = {
      id: crypto.randomUUID(),
      type: "voice",
      username: currentUser.username,
      date: new Date().toLocaleString(),
      url: audioUrl,
    };
    onSend(newMessage);
    setAudioUrl(null);
  };

  return (
    <div className="flex flex-col space-y-2">
      <div className="flex space-x-2">
        {!recording && (
          <button
            onClick={startRecording}
            className="bg-green-500 px-4 py-2 rounded"
          >
            Начать запись
          </button>
        )}
        {recording && (
          <button
            onClick={stopRecording}
            className="bg-red-500 px-4 py-2 rounded"
          >
            Остановить запись
          </button>
        )}
        {audioUrl && (
          <button
            onClick={sendAudio}
            className="bg-blue-500 px-4 py-2 rounded"
          >
            Отправить
          </button>
        )}
      </div>

      {audioUrl && (
        <audio controls src={audioUrl} className="mt-2 rounded bg-gray-700" />
      )}
    </div>
  );
}
