import { useParams } from "react-router-dom";
function TaskDetail(args){
    const { id } = useParams();
    const tarea = args.tareas.find((t) => String(t.id) === String(id));
    return(
        <>
        <h1>Detalles de la tarea:</h1>
        <h2>{tarea.texto}</h2>
        </>
    )
}export default TaskDetail