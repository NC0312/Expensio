import React from 'react';
import{
  BrowserRouter as Router,
  Route,Routes,Navigate
} from 'react-router-dom';

import Login from "./pages/Auth/Login";
import SignUp from './pages/Auth/SignUp';
import Income from './pages/Dashboard/Income';
import Expense from './pages/Dashboard/Expense';
import Home from './pages/Dashboard/Home';

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Root/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signUp' element={<SignUp/>}/>
          <Route path='/dashboard' element={<Home/>}/>
          <Route path='/income' element={<Income/>}/>
            <Route path='/expense' element={<Expense/>}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App;

const Root = () =>{

  //Checking if token exists in localStorage
  const isAuthenticated = !!localStorage.getItem('token');

  //If token exists, redirect to dashboard, else redirect to login
  return isAuthenticated?(
    <Navigate to="/dashboard"/>
  ) : (
    <Navigate to="/login" />
  )

}