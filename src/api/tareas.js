import { api } from "./clientes";

export const listar = () => 
    api.get("/tareas").then(r => r.data);
export const crear = (id,texto) =>
    api.post("/tareas",{ id, texto, hecha:false}).then(r => r.data);
export const actualizar = (id,cambios) =>
    api.patch(`/tareas/${id}`, cambios).then(r => r.data);
export const borrar = (id) =>
    api.delete(`/tareas/${id}`);