export default function LiveStreamViewer({ stream }) {
  return (
    <div className="max-w-xl mx-auto mt-10 bg-gray-800 p-6 rounded-xl">
      <h2 className="text-xl font-bold mb-4">Прямой эфир</h2>
      {stream ? (
        <video src={stream} autoPlay controls className="w-full rounded bg-black"></video>
      ) : (
        <p className="text-gray-400">Эфир не начат</p>
      )}
    </div>
  );
}
