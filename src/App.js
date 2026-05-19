import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './Navbar';
import Home from './Home';
import DenmarkStrait from './DenmarkStrait';
import Hajo from './Hajo';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Navbar/>
      <Routes>

      <Route path='/' element={<Home/>}/>
      <Route path='/denmarkstrait' element={<DenmarkStrait/>}/>
      <Route path='/hajo/:nev' element={<Hajo/>}/>

      </Routes>
      
      </BrowserRouter>
    </div>
  );
}

export default App;
