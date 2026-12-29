import { useState, useEffect } from "react";
import { listar } from "../api/contactos";

export function useContacts() {
  const [contactos, setContacts] = useState([]);
  const [cargandoU, setCargandoU] = useState(true);
  const [errorU, setErrorU] = useState(null);

  useEffect(() => {
    listar()
      .then((data) => setContacts(data))
      .catch(() => setErrorU("No se pudieron cargar los contactos"))
      .finally(() => setCargandoU(false));
  }, []);

  return { contactos, cargandoU, errorU };
}