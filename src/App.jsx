import Tasklist from './components/Task_list.jsx';
import NotFound from './components/notfound.jsx';
//import Clock from './components/clock.jsx';
import { Routes } from 'react-router-dom';
import { Route } from 'react-router-dom';
import NewTask from './components/newTask.jsx';
import Edit from './components/edit.jsx';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import TaskDetail from './components/taskDetail.jsx';
//import LenguageList from './components/lenguage_list.jsx';

function App() {
    const [tareas, setTareas] = useLocalStorage("tareas", []);
    const [tareasCom, setTareasCom] = useLocalStorage("tareasCom", []);


    function addTask(text) {
        setTareas([...tareas, {id: Date.now(), texto: text, hecha: false}]);
    }
    
    function eraseTask(id) {
        const confirmar = window.confirm("¿Estás seguro de que quieres borrar esta tarea?");
        if (!confirmar) return;
        setTareas((prev) => prev.filter((t) => t.id !== id));
        setTareasCom((prev) => prev.filter((t) => t.id !== id));
    }

    function editTask(id,text){
        setTareas((prev) =>
        prev.map((t) =>
      t.id === id ? { ...t, texto: text } : t
    )
  );
    }

    function cambiarEstado(id) {
        setTareas((prev) => prev.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)));
        const indice = tareas.findIndex((t) => t.id === id);
        if (indice === -1) return;
        const tarea = tareas[indice];
        setTareasCom((prev) => [...prev, { ...tarea, hecha: true }]);
        setTareas((prev) => {
        const copia = [...prev];
        copia.splice(indice, 1);
        return copia;
        });
   }

    return(
        <Routes>
            <Route path="/" element={<Tasklist  tareas={tareas} tareasCom={tareasCom} onChangeState={cambiarEstado} onDelete={eraseTask}/>}/>
            <Route path="/tareas/nueva" element={<NewTask  onAdd={addTask}  tareas={tareas}/>}/>
            <Route path="/tareas/:id" element={<TaskDetail tareas={tareas} />}/>
            <Route path="/tareas/:id/editar" element={<Edit onEdit={editTask}  tareas={tareas}/>}/>
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}

export default App;
