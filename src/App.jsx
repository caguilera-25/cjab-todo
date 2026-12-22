import Tasklist from './components/Task_list.jsx';
import Clock from './components/clock.jsx';
//import LenguageList from './components/lenguage_list.jsx';

function App() {
    return(
        <div>
            <Tasklist />
            {/* <LenguageList /> */}
            <Clock />
        </div>
    )
}

export default App;