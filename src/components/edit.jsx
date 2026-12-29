import { useParams } from "react-router-dom";
import FormEdit from "./formEdit";
function Edit(args){
    const { id } = useParams();                      
    const tarea = args.tareas.find((t) => String(t.id) === String(id)); 
    if (!tarea) return <p>Tarea no encontrada (id: {id})</p>;   
    return(
        <FormEdit
            inicial={tarea.texto}
            textoBoton="Editar"
            onGuardar={(t) => args.onEdit(tarea.id, t)} 
        />
    )
}
export default Edit