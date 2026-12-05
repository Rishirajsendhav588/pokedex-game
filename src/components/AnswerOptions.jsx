import { useContext } from 'react';
import AnswerButton from './AnswerButton';
import PokeContext from '../context/PokeContext';

export default function AnswerOptions() {
  const { pokemon, life, score, dispatch } = useContext(PokeContext);

  if (score === 100 || life === 0) {
    return (
      <section aria-label="Game controls" className="w-full">
        <button
          type="button"
          onClick={() => dispatch({ type: 'RESTART_GAME' })}
          className="w-full cursor-pointer rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 font-mono text-sm font-semibold tracking-wider text-sky-400 uppercase shadow-[0_3px_0_0_#0a0a0a] transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-sky-400 hover:bg-neutral-800 active:translate-y-0.5 active:shadow-[0_1px_0_0_#0a0a0a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:text-base"
        >
          Restart Game
        </button>
      </section>
    );
  }

  return (
    <section aria-label="Answer options" className="w-full">
      <div className="grid grid-cols-2 gap-3">
        {pokemon?.options.map((name) => (
          <AnswerButton key={name} label={name} />
        ))}
      </div>
    </section>
  );
}
