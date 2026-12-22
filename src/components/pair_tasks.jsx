import Tarea from "./task"
function PairTasks(props){
    return (
        <div>
            <h2>Tareas de índice par en las listas anteriores:</h2>
             {props.tareas.length === 0 && <p>Aún no completaste tareas</p>}
            <ul>
                {props.tareas.map((tarea,i) => <li key={i}>
                    <span>
                    <Tarea texto={tarea.texto} onErase={() => props.onErase(tarea.id)} /></span>
                </li>)}
            </ul>
        </div>
    )
}

export default PairTasks