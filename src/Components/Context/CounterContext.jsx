import { createContext, useState } from "react";


export let CounterContext = createContext();


export function CounterContextProvider(props){

    const [counter, setcounter] = useState( 20 );

    function changeContextValue(){
        setcounter(Math.round(Math.random()*100))
    }

    return <CounterContext.Provider   value={ {  counter , setcounter  ,changeContextValue  } }>
                   {props.children}
            </CounterContext.Provider>
}