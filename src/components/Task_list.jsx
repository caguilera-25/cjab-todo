import Tarea from "./task";
import TaskCompleted from "./task_completed";
//import { useContador } from "../hooks/useContador";
import { Link } from "react-router-dom";
function Tasklist(args){

  //const {valor, sumar} = useContador();

  //const pending = tareas.filter((tarea) => !tarea.hecha).length;
    return (
        <div>
            <h2>Lista de tareas</h2>
            {/*<button onClick={reset}>Reiniciar</button>*/}
            {/*<h3>Clicks dados en botones eliminar: {valor}</h3>*/}
            <Link to={"/tareas/nueva"}>Agregar tarea</Link>
            {args.tareas.length === 0 && <p>Felicidades! No hay tareas</p>}
            <ul>
                {args.tareas.filter((t) => !t.hecha).map((tarea) => <li key={tarea.id} className={"task_list"}>  
                <label>
                <span>
                    <Tarea numero={tarea.id} key={tarea.id} texto={tarea.texto} onErase={() => args.onDelete(tarea.id)} onChangeState={args.onChangeState} />
                </span>
                </label>    
                </li>
                  )}
            </ul>     
        <TaskCompleted tareas={args.tareasCom}  onErase={args.onDelete}  />
        </div>
    )
}
export default Tasklist;