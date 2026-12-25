import { useEffect, useState } from "react";

export function useLocalStorage(clave,ini){
    const [valor,setValor] = useState(() => {
        const guardado = localStorage.getItem(clave);
        return guardado
            ? JSON.parse(guardado)
            : ini;
    })
    useEffect(() => {
        const text = JSON.stringify(valor);
        localStorage.setItem(clave,text)
    } ,[clave,valor]);

    return[valor, setValor];
};


