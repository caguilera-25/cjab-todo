function Tarea(arg) {
    return (
  
    <><span> Tarea {arg.numero}: {arg.texto} <span></span>
            <button onClick={arg.onErase}>Eliminar</button>
        </span></>
    
    )
}
export default Tarea;