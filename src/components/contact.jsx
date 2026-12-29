import { Link } from "react-router-dom";
function Contact(props){
    return(
        <div style={{display:"felx", gap: "12px"}}>
             ID: {props.id} <Link to={`/contactos/${props.id}/detalle`}>Nombre: {props.name}</Link> Correo: {props.email}
        </div>
    )
}
export default Contact;