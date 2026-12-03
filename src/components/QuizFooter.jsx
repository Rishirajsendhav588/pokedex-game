import Pokeball from './Pokeball';

export default function QuizFooter() {
  return (
    <footer className="flex w-full items-center justify-center gap-2 pt-1">
      <span className="opacity-85">
        <Pokeball size="sm" active />
      </span>
      <p className="font-mono text-xs tracking-[0.22em] text-[#FFE4E6]/80 uppercase">
        GUESS THE POKÉMON
      </p>
    </footer>
  );
}
