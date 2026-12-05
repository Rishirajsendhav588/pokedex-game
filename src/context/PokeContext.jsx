import { createContext, useReducer } from "react"
import PokeReducer from "./PokeReduser"

const PokeContext = createContext()

export const PokeProvider = ({ children }) => {

    const initilState = {
        pokemon: null,
        life: 3,
        score: 0,
        questions: -1,
        restartCount: 0

    }

    const [state, dispatch] = useReducer(PokeReducer, initilState)

    return (
        <PokeContext.Provider value={{ ...state,  dispatch }}>
            {children}
        </PokeContext.Provider>
    )

}


export default PokeContext 