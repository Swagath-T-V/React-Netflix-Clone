import React, { useEffect, useRef } from 'react'
import "./Navbar.css"
import logo  from "../../assets/logo.png"
import search_icon  from "../../assets/search_icon.svg"
import bell_icon  from "../../assets/bell_icon.svg"
import profile_img from "../../assets/profile_img.png"
import caret_icon from "../../assets/caret_icon.svg"
import { logout } from '../../firebase'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../Context/AuthContex'

function Navbar() {

    const { currentUser} = useAuth()
    const navRef = useRef()
    const navigateLogout = useNavigate()
    
    const handleScroll = () => {
        if (navRef.current) {
            if (window.scrollY >= 80) {
                navRef.current.classList.add('nav-dark');
            } else {
                navRef.current.classList.remove('nav-dark');
            }
        }
    };

    useEffect(()=>{
        
       window.addEventListener("scroll", handleScroll);

       return () => window.removeEventListener("scroll", handleScroll);
    },[])

  return (
    <div ref={navRef} className='navbar'>
        <div className='navbar-left'>
            <img src={logo} alt="Logo-image" />
            <ul>
                <li>Home</li>
                <li>TV Shows</li>
                <li>Movies</li>
                <li>News & Popular</li>
                <li>My List</li>
                <li>Browse by Languages</li>
            </ul>
        </div> 
        <div className='navbar-right'>
            <img src={search_icon} alt="search-icon" className='icons'/>
            <p>Children</p>
            <img src={bell_icon} alt="bell_icon" className='icons'/>

            {currentUser && (
                <div className='navbar-profile'>
                    <img src={profile_img} alt="bell_icon" className='profile'/>
                    <img src={caret_icon} alt="caret_icon" />
                    <div className='dropdown'>
                        <p onClick={()=>{logout(navigateLogout)}}>Sign Out of Netflix</p>
                    </div>
                </div>
            )}
            
        </div>
    </div>
  )
}

export default Navbar
