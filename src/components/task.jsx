import { Link } from "react-router-dom";
import Checkbocs from "./checkbocs";
function Tarea(arg) {
    return (
  
    <div style={{display:"flex", gap: "12px"}} >
        <Checkbocs hecha={arg.hecha} id={arg.id} onToggle={() => arg.onChangeState(arg.numero)} />
        Tarea {arg.numero}: {arg.texto} 
        <div className="tareas-acciones">
        <Link className="btn-chico" to={`/tareas/${arg.numero}/`}>Ver</Link>
        <Link  className="btn-chico" to={`/tareas/${arg.numero}/editar`}>Editar</Link>
        <button className="btn-chico" onClick={() => arg.onErase(arg.numero)}>Eliminar</button>
        </div>
    </div>
    
    )
}
export default Tarea;