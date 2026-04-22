import React, { useState } from 'react';
import './App.css';
import EmployeesView from './components/EmployeesView';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AddEmployee from './components/AddEmployee';
import EditEmployee from './components/EditEmployee';
import Login from './components/Login';
import PrintEmployee from './components/PrintEmployee';
function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login></Login>}></Route>
          <Route path='/employeesview' element={<EmployeesView />}></Route>
          <Route path='/addemployee' element={<AddEmployee />}></Route>
          <Route path='/editemployee/:code' element={<EditEmployee></EditEmployee>}></Route>
          <Route path='/printemployee/:code' element={<PrintEmployee></PrintEmployee>}></Route>
         
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
