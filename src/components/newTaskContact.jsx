import { useParams, useNavigate } from "react-router-dom";
import { useTareas } from "../hooks/useTareas";
import FormEdit from "./formEdit";

function NuevaTareaContacto() {
  const { id } = useParams();   
  const contactId = Number(id);             
  const navigate = useNavigate();
  const { addTask } = useTareas(contactId);

  const guardar = (texto) => {
    addTask(texto).then(() => navigate(`/contactos/${id}/tareas`));
  };

  return <FormEdit textoBoton="Agregar" onGuardar={guardar} />;
}
export default NuevaTareaContacto;