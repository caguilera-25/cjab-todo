import Tarea from "./task";
import NewTask from "./newTask";
import Checkbocs from "./checkbocs";
import TaskCompleted from "./task_completed";
import { useState } from 'react';
import { useEffect } from 'react';
function Tasklist(){
  const [tareas, setTareas] = useState([
    {id: 1,texto: "Ir a la Nueva Olla", hecha:false},
    {id: 2,texto: "Sacar a pasear al perro", hecha:false},
    {id: 3,texto: "Hacer la tarea de Roshka", hecha:false},
    {id: 4,texto: "Comer el recalentado de la cena de ayer", hecha:false},
    {id: 5,texto: "Jugar Minecraft", hecha:false}
  ]);
  const tareasCompletadas = tareas.filter((t) => t.hecha);
  /*const [clicks, setClicks] = useState(0);*/
  const pending = tareas.filter((tarea) => !tarea.hecha).length;
  function eraseTask(id) {
  setTareas((prev) => prev.filter((t) => t.id !== id));
}
  function addTask(text) {
        setTareas([...tareas, {id: Date.now(), texto: text, hecha: false}]);
  }
  /*useEffect(() => {
    Acá iba el document.title
    {clicks > 10 && alert("Cuantas tareas vas a hacer hoy??")}
  }, [clicks]);*/
  useEffect(() => {
    document.title = `${pending} tareas pendientes`;
  }, [pending]);

  function cambiarEstado(id) {
    setTareas((prev) =>
    prev.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t))
    );
  }
    return (
        <div>
            <h2>Lista de tareas</h2>
            {/* <h3>Clicks dados en botones eliminar: {clicks}</h3> */}
            <NewTask onAdd={addTask} />
            {tareas.length === 0 && <p>Felicidades! No hay tareas</p>}
            <ul>
                {tareas.filter((t) => !t.hecha).map((tarea) => <li key={tarea.id} className={"task_list"}>  
                <label>
                <Checkbocs hecha={tarea.hecha} id={tarea.id} onToggle={cambiarEstado} />
                 <span>
                    <Tarea numero={tarea.id} key={tarea.id} texto={tarea.texto} onErase={() => eraseTask(tarea.id)} />
                </span>
                </label>    
                </li>
                  )}
            </ul>     
        <TaskCompleted tareas={tareasCompletadas}  onErase={eraseTask}  />
        </div>
    )
}
export default Tasklist;