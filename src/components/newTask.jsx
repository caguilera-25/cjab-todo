
import FormEdit from './formEdit';


function NewTask(args) {
    return (
        <FormEdit
            inicial={""}
            textoBoton="Guardar"
            onGuardar={args.onAdd}
        />
    )
}
export default NewTask;