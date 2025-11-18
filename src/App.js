import { useState } from 'react';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Layout from './Components/Pages/LayoutPage/Layout';
import Home from './Components/Pages/HomePage/Home';
import Signup from './Components/Pages/SignupPage/Signup';
import Register from './Components/Pages/Register/Register';
import Admin from './Components/Pages/AdminPage/Admin';
import Users from './Components/Pages/UsersPage/Users';


function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <Routes>
      <Route path='/' element={<Layout isAdmin={isAdmin} />}>
        <Route index element={<Home isAdmin={isAdmin} />}></Route>
        <Route path='signup' element={<Signup />}></Route>
        <Route path='/register' element={<Register />}></Route>
        <Route path='/admin' element={<Admin setIsAdmin={setIsAdmin} />}></Route>
        <Route path='/users' element={<Users />}></Route>
      </Route>
    </Routes>
  );
};

export default App;
