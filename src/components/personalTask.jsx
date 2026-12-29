import { useParams } from "react-router-dom";
import { useTareas } from "../hooks/useTareas";
import Tasklist from "./Task_list";

function PersonalTaskList() {
  const { id } = useParams(); 
  const contactId = Number(id);                          
  const { tareas, tareasCom, cargando, error, eraseTask, cambiarEstado } = useTareas(contactId);
  return (
    <Tasklist
      tareas={tareas}
      tareasCom={tareasCom}
      cargando={cargando}
      error={error}
      onDelete={eraseTask}
      onChangeState={cambiarEstado}
      contactId={id}          
    />
  );
}
export default PersonalTaskList;