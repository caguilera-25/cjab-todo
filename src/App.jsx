import Tasklist from './components/Task_list.jsx';
import NotFound from './components/notfound.jsx';
import Clock from './components/clock.jsx';
import { Routes } from 'react-router-dom';
import { Route } from 'react-router-dom';
import NewTask from './components/newTask.jsx';
import Edit from './components/edit.jsx';
import TaskDetail from './components/taskDetail.jsx';
import ContactList from './components/contactList.jsx';
import ContactDetail from './components/contactDeta.jsx';
import { useTareas } from './hooks/useTareas.js';
import { useContacts } from './hooks/useContacts.js';
import { Link } from 'react-router-dom';

function App() {
const { tareas, tareasCom, setTareas, addTask, cargando, error ,eraseTask,filtro, editTask, cambiarEstado, cambiarFiltro } = useTareas();
const { contactos,errorU,cargandoU } = useContacts();
    return(
        <div className='DivGeneral'>
            <div className='Encabezao'><h1 className='header-barra'>Lista de tareas</h1>
            <Link className="btn-verde" to={"/tareas/nueva"}>
                Agregar tarea
            </Link>
            <button className="btn-verde-claro" onClick={() => cambiarFiltro(true)}>Hechas</button>
            <button className="btn-verde-claro" onClick={() => cambiarFiltro(false)}>Pendientes</button>
            </div>
            <Routes>
                <Route path="/" element={<Tasklist  tareas={tareas} tareasCom={tareasCom} filtro={filtro} cargando={cargando} error={error} onChangeState={cambiarEstado} onDelete={eraseTask} setTareas={setTareas}/>}/>
                <Route path="/tareas/nueva" element={<NewTask  onAdd={addTask}  tareas={tareas}/>}/>
                <Route path="/tareas/:id" element={<TaskDetail tareas={tareas} />}/>
                <Route path="/tareas/:id/editar" element={<Edit onEdit={editTask}  tareas={tareas}/>}/>
                <Route path="/contactos" element={<ContactList contacts={contactos}cargando={cargando} error={error}/>}/>
                <Route path="/contactos/:id/detalle" element={<ContactDetail contacts={contactos} cargando={cargandoU} error={errorU}/>}/>
                <Route path="*" element={<NotFound />} />
            </Routes>
            <Clock/>
        </div>
    )
}

export default App;
