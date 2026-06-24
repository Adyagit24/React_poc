import React,{useEffect} from 'react'
import "./App.css"
import TaskForm from './component/TaskForm'
import TaskColumn from './component/taskColumn'
// import todoIcon from './assets/direct-hit.png'
// import doingIcon from './assets/glowing-star.png'
// import doneIcon from './assets/check-mark-button.png'
import Navbar from './component/Navbar'
import {Route,Routes} from 'react-router-dom'
import Home from './component/Home'
import Contact from './component/Contact'
import About from './component/About'
import NotFound from './component/NotFound'
import Product from './component/Product'

import { useSelector } from "react-redux";
import ThemeToggle from "./component/feature/theme/themeToggle.jsx";



const App = () => {
  const mode = useSelector((state) => state.theme.mode);
  
useEffect(() => {
    document.body.className = mode;
  }, [mode]);


  return (
    <div className="app">
      <Navbar/>
      
    <h1>Redux Toolkit Theme Toggle</h1>
      <ThemeToggle />


    {/* //  <Contact address="cuttack"></Contact> */}
      {/* <TaskForm></TaskForm> */}
      <main className ="app_main">
        {/* <TaskColumn title="To Do" icon={todoIcon}/>
         <TaskColumn title="Doing" icon={doingIcon}/>
        <TaskColumn title ="Done" icon={doneIcon}/>
         */}
        <Routes><Route path="/" element={<Home/>}/>
        <Route  path ="/contact" element={<Contact/>}/>
        <Route path ="/about" element={<About/>}/>
        <Route path="/product/:id" element={<Product/>}/>
        
        <Route path ="/*" element={<NotFound/>}/>
        </Routes>
        
      </main>
      
      
    </div>
  )
}

export default App
