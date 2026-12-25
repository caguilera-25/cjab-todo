import { useState } from "react";
import { useNavigate } from "react-router-dom";
function FormEdit({ inicial = "", onGuardar, textoBoton = "Guardar" }){
    const navigate = useNavigate();
    

    const [error, setError] = useState("");
    const [texto, setTexto] = useState(inicial);
    function enviar(e){
        e.preventDefault();
        const limpio = texto.trim();
        if(!limpio)
            return setError("Es obligatorio");
        if(limpio.length > 100){
            setTexto("");
            return setError("Máximo 100 caracteres")}
        setError("");
        onGuardar(limpio);
        navigate("/");
    };

    return (
        <>
        <h1>{textoBoton} tarea </h1>
        <form onSubmit={enviar}>
            <input
                type="text"
                value={texto}
                onChange={(e) => {
                    setTexto(e.target.value);
                    if (error) setError("");
                }}
            />
            <button type='submit'>
                {textoBoton} 
            </button>
            {error && <p className="error">{error}</p>}
        </form>
            </>
    )
}
export default FormEdit