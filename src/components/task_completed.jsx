import Tarea from "./task";
function TaskCompleted(arg) {
    return (
        <div>
            <h2>Tareas completadas!</h2>
             {arg.tareas.length === 0 && <p>Aún no completaste tareas</p>}
            <ul>
                {arg.tareas.map((tarea,i) => <li key={i}>
                    <span style={{
                    textDecoration:'line-through',
                    opacity: tarea.hecha ? 0.5 : 1
                    }}>
                    <Tarea numero={tarea.id} hecha={tarea.hecha} texto={tarea.texto} onErase={() => arg.onErase(tarea.id)} onChangeState={arg.onChangeState}/> </span>
                </li>)}
            </ul>
        </div>
    )
}
export default TaskCompleted;