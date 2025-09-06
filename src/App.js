import { Route, Routes } from 'react-router-dom';
import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import MainPage from './pages/MainPage';
import WebsitePage from './pages/WebsitePage';
import HomeSection from './pages/HomeSection';
import Store from './pages/Store';
import Login from './pages/Login';
import Register from './pages/Register';
import Pricing from './pages/Pricing';


function App() {
  return (
    <div className="App">
   
    <Navbar/>

    <Routes>
      <Route path='/' element={<MainPage/>}/>
      <Route path='/website' element={<WebsitePage/>}/>
      <Route path='/' element={<HomeSection/>}/>
      <Route path='/online-store' element={<Store/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/pricing' element={<Pricing/>}/>
    </Routes>
    </div>
  );
}

export default App;
