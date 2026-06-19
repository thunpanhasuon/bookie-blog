export default function FlappyDinoPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <h1 className="text-3xl font-bold mb-4">
        Flappy Dino
      </h1>
      <p className="text-gray-400">
        Built with C++, Raylib and WebAssembly.
      </p>
       <div className="mt-6 rounded-xl overflow-hidden border">
        <iframe
            src="/game/webbuild/game.html"
            width="600"
            height="600"
            className="w-full h-[700px]"
        />
      </div>
    </main>
  );
}