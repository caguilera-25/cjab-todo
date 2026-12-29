import Tarea from "./task";
import TaskCompleted from "./task_completed";

import { Link } from "react-router-dom";

function Tasklist(args){
    if (args.cargando) return <p>Cargando lista de tareas...</p>;
    if (args.error) return <p className="error">{args.error}</p>;
    return (<>
        <div className='DivGeneral'>
            <span>
            <h2 className="header">Pendientes</h2>
            {/*<button onClick={() => navigate("/contactos")}>Contactos</button>*/}
            <Link className="" to={"/tareas/nueva"}>
                Agregar tarea
            </Link></span>
            {args.tareas.length === 0 && <p>Felicidades! No hay tareas</p>}
            <ul className="lista-tareas">
                {args.tareas.filter((t) => !t.hecha).map((tarea) => <li key={tarea.id} className={"task_list"}>  
                <label>
                <span>
                    <Tarea numero={tarea.id} key={tarea.id} contactId={tarea.contactId}texto={tarea.texto} onErase={() => args.onDelete(tarea.id)} onChangeState={args.onChangeState} />
                </span>
                </label>    
                </li>
                  )}
            </ul>     
            </div>
            <div className='DivGeneral'>
        <TaskCompleted tareas={args.tareasCom}  onErase={args.onDelete} onChangeState={args.onChangeState} />
        </div>
        </>
    )
}
export default Tasklist;