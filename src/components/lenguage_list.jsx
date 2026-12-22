import Lenguage from "./lenguage.jsx";
import { useState, useEffect } from 'react';

function LenguageList() {
    const [lenguajes, setLenguajes] = useState([
        {nombre: "JavaScript", id: 1, likes: 0},
        {nombre: "Python", id: 2, likes: 0},
        {nombre: "Java", id: 3, likes: 0},
        {nombre: "C++", id: 4, likes: 0},
        {nombre: "Ruby", id: 5, likes: 0}
    ]);

    const [totalLikes, setTotalLikes] = useState(0);

    useEffect(() => {
        console.log("Lenguajes actualizados");
    }, [lenguajes]);

    /*function likeLenguage(id) { //Version del Profesor
        setLenguajes(prev => prev.map(l => l.id === id ? {...l, likes: l.likes + 1} : l));
        setTotalLikes(prev => prev + 1);
    }*/

    function likeLenguage(id) { //La que pensé
        const copia = [...lenguajes];
        copia[id - 1].likes += 1;
        setLenguajes(copia);
        setTotalLikes(prev => prev + 1);    
    }


    function resetLikes() {
        setLenguajes(prev => prev.map(l => ({...l, likes: 0})));
        setTotalLikes(0);
    }
    useEffect(() => {
        document.title = `${totalLikes} likes en total`;
    }, [totalLikes]);

    return (
        <div>
            <h2>Lista de lenguajes</h2> 
            <button onClick={resetLikes}>Reset likes</button>
            <ul>
                {lenguajes.map((lenguaje,i) => <li key={i}>
                    <Lenguage nombre={lenguaje.nombre} id={lenguaje.id} likes={lenguaje.likes} onLike={() => likeLenguage(lenguaje.id)} />
                </li>     
                )   
            }
            </ul>
        </div>
    )
}
export default LenguageList;