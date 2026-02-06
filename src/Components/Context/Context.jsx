import { createContext, useState } from 'react';

export let Context = createContext();

export function ContextProvider(props) {
  const [Token, setToken] = useState(localStorage.getItem('userToken'));

  return (
    <Context.Provider value={{ Token, setToken }}>
      {props.children}
    </Context.Provider>
  );
}
