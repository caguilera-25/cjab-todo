import { useState, useEffect } from "react";
import { listar, crear, borrar, actualizar} from "../api/tareas";

export function useTareas() {
  const [tareas, setTareas] = useState([]);
  const [filtro,setFiltro] = useState(null);
  const tareasCom = tareas.filter((t) => t.hecha);
  const [cargando, setCargando] = useState(true);   
  const [error, setError] = useState(null);  

  useEffect(() => {
  listar(filtro)
    .then((data) => {
      setTareas(data);
      setError(null);
    })
    .catch(() => setError("No se pudieron cargar las tareas"))
    .finally(() => setCargando(false));
  }, [filtro]);

  const cambiarFiltro = (nuevoFiltro) => {
    if (nuevoFiltro === filtro) return;
    setCargando(true);
    setError(null);
    setFiltro(nuevoFiltro);
  };

  const addTask = (text) => 
    crear(String(Date.now()), text)
      .then((nuevaTarea) => setTareas((prev) => [...prev, nuevaTarea]))
      .catch(() => setError("No se pudo agregar la tarea."))
      .finally(() => setCargando(false));

  const eraseTask = (id) => {
    const confirmar = window.confirm("¿Estás seguro de que quieres borrar esta tarea?");
    if (!confirmar) return;
    borrar(id)
      .then(() => setTareas((prev) => prev.filter((t) => t.id !== id)))
      .catch(() => setError("No se pudo borrar la tarea."));
    };

  const editTask = (id, texto) => {
    actualizar(id, { texto })
        .then(() => setTareas((prev) => prev.map((t) => (t.id === id ? { ...t, texto } : t))))
        .catch((error) => console.error("Error al editar tarea:", error));
  };

  const cambiarEstado = (id) => {
  const tarea = tareas.find((t) => t.id === id);
  if (!tarea) return;

  const nuevoEstado = !tarea.hecha;

  actualizar(id, { hecha: nuevoEstado })
    .then(() =>
      setTareas((prev) =>
        filtro === null
          ? prev.map((t) => (t.id === id ? { ...t, hecha: nuevoEstado } : t))
          : prev.filter((t) => t.id !== id)
      )
    )
    .catch(() => setError("No se pudo cambiar el estado de la tarea."));
};

  return { tareas, tareasCom,cambiarFiltro, filtro,cargando, error, setTareas, addTask, eraseTask, editTask, cambiarEstado };
}