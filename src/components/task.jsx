import { Link } from "react-router-dom";
import Checkbocs from "./checkbocs";
function Tarea(arg) {
    return (
  
    <div style={{display:"flex", gap: "12px"}} >
            <Checkbocs hecha={arg.hecha} id={arg.id} onToggle={() => arg.onChangeState(arg.numero)} />
             Tarea {arg.numero}: {arg.texto} 
            <button onClick={() => arg.onErase(arg.numero)}>Eliminar</button>
            <Link to={`/tareas/${arg.numero}/`}>Detalle de la tarea</Link>
            <Link to={`/tareas/${arg.numero}/editar`}>Editar</Link>
    </div>
    
    )
}
export default Tarea;