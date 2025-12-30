import GameContainer from '@/components/game/GameContainer';
import AdPlaceholder from '@/components/AdPlaceholder';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8">
      <AdPlaceholder className="w-full max-w-4xl mb-4" />
      <div className="flex-grow flex flex-col items-center justify-center w-full">
        <GameContainer />
      </div>
    </main>
  );
}
