import Contact from "./contact";

function ContactList(props){
    if (props.cargando) return <p>Cargando usuarios...</p>;
    if (props.error) return <p className="error">{props.error}</p>;
    return(
        
        <div style={{display:"flex",gap:"12px"}}>
            <h1>Lista de Contactos</h1>
            <ul>
                {props.contacts.map((contact,i) => <li key={i}>
                    <Contact id={contact.id} name={contact.name} email={contact.email} />
                </li>)}
            </ul>
        </div>
    )
}export default ContactList;