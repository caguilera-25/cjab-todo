import Tarea from "./task";


function Tasklist(args){
    if (args.cargando) return <p>Cargando lista de tareas...</p>;
    if (args.error) return <p className="error">{args.error}</p>;
    const titulo =
    args.filtro === true
      ? "Tareas completadas!"
      : args.filtro === false
      ? "Pendientes"
      : "Todas las tareas";

    const mensajeVacio =
    args.filtro === true
      ? "Aún no completaste tareas"
      : args.filtro === false
      ? "Felicidades! No hay tareas pendientes"
      : "No hay tareas todavía";
    return (<>
        <div className='DivGeneral'>
            <span>
            <h2 className="header">{titulo}</h2>
            {/*<button onClick={() => navigate("/contactos")}>Contactos</button>*/}
            </span>
            {args.tareas.length === 0 && <p>{mensajeVacio}</p>}
            <ul className="lista-tareas">
            {args.tareas.map((tarea) => (
                <li key={tarea.id} className="task_list">
                <span
                    style={{
                    textDecoration: tarea.hecha ? "line-through" : "none",
                    opacity: tarea.hecha ? 0.5 : 1,
                    }}
                >
                    <Tarea
                    numero={tarea.id}
                    contactId={tarea.contactId}
                    hecha={tarea.hecha}
                    texto={tarea.texto}
                    onErase={() => args.onDelete(tarea.id)}
                    onChangeState={args.onChangeState}
                    />
                </span>
                </li>
            ))}
            </ul>   
            </div>
            
        </>
    )
}
export default Tasklist;