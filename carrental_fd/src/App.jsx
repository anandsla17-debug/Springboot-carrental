
import AdminLogin from './Admincomponent/AdminLogin';
import AdminRegister from './Admincomponent/AdminRegister'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from './Home/Home';
import Update from './Home/Update';
import Useffects from './Useeffcts';
import Addcarrental from './Home/Addcarrental';
function App() {


  return (
    <BrowserRouter>
    <Routes>
<Route path='/Registation' element={<AdminRegister></AdminRegister>}></Route>
<Route path='/' element={<AdminLogin></AdminLogin>}></Route>
<Route path='/home' element={<Home></Home>}></Route>
<Route path='/update' element={<Update></Update>}></Route>
<Route path='/useffect' element={<Useffects></Useffects>}></Route>
<Route path='/add' element={<Addcarrental></Addcarrental>}></Route>
    </Routes>
     
    </BrowserRouter>
  )
}

export default App
