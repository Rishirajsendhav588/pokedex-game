import QuizHeader from './components/QuizHeader';
import PokemonDisplay from './components/PokemonDisplay';
import GameStatus from './components/GameStatus';
import AnswerOptions from './components/AnswerOptions';
import QuizFooter from './components/QuizFooter';

export default function App() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-[#121316] p-4 text-[#FFFDF9] sm:p-6">
      <div className="flex w-full max-w-[500px] flex-col gap-6 rounded-2xl border border-[#FFE4E6]/45 bg-[#CC1C24] p-5 opacity-100 scale-100 translate-y-0 transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] starting:opacity-0 motion-safe:starting:scale-[0.97] motion-safe:starting:translate-y-2 motion-reduce:transition-opacity sm:gap-7 sm:p-8">
        <QuizHeader />
        <PokemonDisplay />
        <GameStatus />
        <AnswerOptions />
        <QuizFooter />
      </div>
    </main>
  );
}
