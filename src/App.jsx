
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Landing from './pages/Landing'
import Home from './pages/Home'
import Auth from './pages/Auth'
import Pnf from './components/Pnf'
import Footer from './components/Footer'
import Dashboard from './adminpage/Dashboard'
import Eventlist from './adminpage/Eventlist'
import Userlist from './adminpage/Userlist'
import Bookinglist from './adminpage/Bookinglist'
import { Bounce, ToastContainer } from 'react-toastify'
import { useContext } from 'react'
import { authorizationContext } from './ContextAPI/ContextAPI'



function App() {


const { isAuthorized } = useContext(authorizationContext)

  return (
    <>
   <ToastContainer position="top-center" autoClose={5000} theme="colored" transition={Bounce}/>
   <Routes>
        <Route path={'/'} element={<Landing/>}/>
        <Route path={'/home'} element={isAuthorized ? <Home /> : <Navigate to={'/login'}/>}/>
        <Route path={'/login'} element={<Auth/>}/>
        <Route path={'/register'} element={<Auth insideRegister={true}/>}/>
        <Route path={'/dashboard'} element={isAuthorized ? <Dashboard /> : <Navigate to={'/login'}/> }/>
        <Route path={'/eventlist'} element={isAuthorized ? <Eventlist/> : <Navigate to={'/login'}/>}/>
        <Route path={'/userlist'} element={isAuthorized ? <Userlist/> : <Navigate to={'/login'}/>}/>
        <Route path={'/bookinglist'} element={isAuthorized ? <Bookinglist/> : <Navigate to={'/login'}/>}/>
        <Route path={'/*'} element={<Pnf/>}/>
   </Routes>
  
    
      
    </>
  )
}

export default App
