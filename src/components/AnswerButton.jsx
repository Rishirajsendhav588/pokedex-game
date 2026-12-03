import { useContext } from "react"
import PokeContext from "../context/PokeContext"


export default  function AnswerButton({ label }) {
  const { pokemon, dispatch} = useContext(PokeContext)    
  const checkAnswer = (name) => {
    if(pokemon.name === name.toLowerCase()) {
      dispatch({
        type: "INCREASE_SCORE",
      })
    }else {
      dispatch({
        type: "DECREASE_LIFE",
      })
    }
  }

  return (
    <button
      onClick= {() => checkAnswer(label)}
      type="button"
      className="w-full cursor-pointer rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-neutral-100 shadow-[0_3px_0_0_#0a0a0a] transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-sky-400 hover:bg-neutral-800 active:translate-y-0.5 active:shadow-[0_1px_0_0_#0a0a0a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:text-base"
    >
      {label}
    </button>
  );
}


