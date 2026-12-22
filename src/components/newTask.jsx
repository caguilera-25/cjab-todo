import { useState } from 'react';

function NewTask(args) {

    const [texto, setTexto] = useState("");

    return (
        <div>
            <input type="text" value={texto} onChange={(e) => setTexto(e.target.value)} />
            <button onClick={() => {
                args.onAdd(texto);
                setTexto("");
            }}>
                Agregar tarea
            </button>
        </div>
    )
}
export default NewTask;