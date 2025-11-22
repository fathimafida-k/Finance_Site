import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {ToastContainer} from "react-toastify"
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import Footer from './Footer'
import Auth from './Auth'
import AboutUs from './AboutUs'
import User from './User'
import SendMoney from './SendMoney'
import ViewTransaction from './ViewTransaction'
import Contact from './Contact'

function App() {
 

  return (
    <>

            <ToastContainer
        position="top-center"
        autoClose={5000}
        closeOnClick={false}
        theme="colored"
      />
    <Routes>
     <Route path={"/"} element={<Home/>} />
       <Route path={"/register"} element={<Auth insideregister={true} />} />
        <Route path={"/login"} element={<Auth />} />
          <Route path={"/about"} element={<AboutUs />} />
           <Route path={"/user"} element={<User />} />
            <Route path={"/send"} element={<SendMoney />} />
              <Route path={"/view"} element={<ViewTransaction />} />
                <Route path={"/contact"} element={<Contact />} />
      
      </Routes> 
      <Footer/>  
  
    </>
  )
}

export default App
