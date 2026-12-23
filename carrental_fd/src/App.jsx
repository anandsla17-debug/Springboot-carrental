
import AdminLogin from './Admincomponent/AdminLogin';
import AdminRegister from './Admincomponent/AdminRegister'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from './Home/Home';
import Update from './Home/Update';
function App() {


  return (
    <BrowserRouter>
    <Routes>
<Route path='/Registation' element={<AdminRegister></AdminRegister>}></Route>
<Route path='/' element={<AdminLogin></AdminLogin>}></Route>
<Route path='/home' element={<Home></Home>}></Route>
<Route path='/update' element={<Update></Update>}></Route>
    </Routes>
     
    </BrowserRouter>
  )
}

export default App
