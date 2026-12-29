import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function ContactDetail(props){
    const { id } = useParams();
    const contact = props.contacts.find((t) => String(t.id) === String(id));
    const navigate = useNavigate();

    console.log("id de la URL:", id, typeof id);
    console.log("props.contacts:", props.contacts);

    if (!contact) {
    return (
      <div>
        <p>Cargando contacto...</p>
        <button onClick={() => navigate("/contactos")}>Volver</button>
      </div>
        );
    }

    return( 
        <div style={{gap:"12px"}}>
            <span>
                <h1>Contacto:</h1>
                <h2>Nombre del Contacto: {contact.name}</h2>
            </span>
            <button onClick={() => navigate("/contactos")}>Volver</button>
        </div>
    )
}export default ContactDetail;