import React, { useEffect } from 'react'
import Home from "./Pages/Home/Home"
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import Login from "./Pages/Login/Login"
import Player from './Pages/Player/Player'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
import { ToastContainer } from 'react-toastify';
import { useAuth } from './Context/AuthContex'
import { Navigate } from 'react-router-dom'

function App() {

    const {currentUser} = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
        if (user) {
            console.log("Logged In");
            if(location.pathname === "/login"){
                navigate("/");
            }
        } else {
            console.log("Logged Out");
            if(location.pathname !== '/login'){
                navigate("/login");
            }
        }
        });
        return () => unsubscribe();
    },[navigate,location.pathname]);
    
  return (
    <div>
        <ToastContainer theme='dark'/>
        <Routes>
            <Route path='/login' element={<Login />} />
            <Route path='/' element={currentUser ? <Home /> : <Navigate to='/login' />} />
            <Route path='/player/:id' element={currentUser ? <Player /> : <Navigate to='/login' />} />
        </Routes>
    </div>
  )
}

export default App
 