import { api } from "./clientes";

export const listar = () => 
    api.get("/contacts").then(r => r.data);