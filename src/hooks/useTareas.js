import { useState, useEffect } from "react";
import { listar, crear, borrar, actualizar} from "../api/tareas";

export function useTareas() {
  const [tareas, setTareas] = useState([]);
  const tareasCom = tareas.filter((t) => t.hecha);
  const [cargando, setCargando] = useState(true);   // empieza en true: arranca cargando
  const [error, setError] = useState(null);  

  useEffect(() => {
    listar()
      .then((data) => setTareas(data))
      .catch(() => setError("No se pudieron cargar las tareas"))
      .finally(() => setCargando(false)); 
  }, []);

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
    actualizar(id, { hecha: !tarea.hecha })
      .then(() => setTareas((prev) => prev.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t))))
      .catch(() => setError("No se pudo cambiar el estado de la tarea."));
  };

  return { tareas, tareasCom, cargando, error, setTareas, addTask, eraseTask, editTask, cambiarEstado };
}