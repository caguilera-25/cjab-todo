import Tarea from "./task";
import { useState } from 'react';

function Tasklist(){
    const [tareas, setTareas] = useState([
    {texto: "Ir a la Nueva Olla", hecha:false},
    {texto: "Sacar a pasear al perro", hecha:false},
    {texto: "Hacer la tarea de Roshka", hecha:false},
    {texto: "Comer el recalentado de la cena de ayer", hecha:false},
    {texto: "Jugar Minecraft", hecha:false}
  ]);

  function cambiarEstado(index) {
    const copia = [...tareas];
    copia[index].hecha = !copia[index].hecha;
    setTareas(copia);
  }
    return (
        <div>
            <h2>Lista de tareas</h2>
            {tareas.length === 0 && <p>No hay tareas</p>}
            <ul>
                {tareas.map((tarea,i) => <li key={i} style={{backgroundColor: tarea.hecha ? "green" : "red"}}> 
                <label>
                <input
                  type="checkbox"
                  checked={tarea.hecha}
                  onChange={() => cambiarEstado(i)}
                 />
                 <span style={{
                    textDecoration: tarea.hecha ? 'line-through' : 'none',
                    opacity: tarea.hecha ? 0.5 : 1
                    }}>
                    <Tarea numero={i + 1} key={i} texto={tarea.texto} />
                </span>
                </label>    
                </li>
                  ) }
            </ul>
        </div>
    )
}

export default Tasklist;