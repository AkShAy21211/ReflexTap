import GameContainer from '@/components/game/GameContainer';

export default function PlayPage() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 overflow-hidden">
      <div className="flex-grow flex flex-col items-center justify-center w-full">
        <GameContainer />
      </div>
    </main>
  );
}
