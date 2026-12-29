import { api } from "./clientes";

export const listar = (contactId) => 
    //api.get("/tareas").then(r => r.data);
      api.get(contactId ? `/tareas?contactId=${contactId}` : "/tareas").then(r => r.data);
export const crear = (id,texto,contactId) =>
    //api.post("/tareas",{ id, texto, hecha:false}).then(r => r.data);
    api.post("/tareas", { id, texto, hecha: false, contactId }).then(r => r.data);
export const actualizar = (id,cambios) =>
    api.patch(`/tareas/${id}`, cambios).then(r => r.data);
export const borrar = (id) =>
    api.delete(`/tareas/${id}`);