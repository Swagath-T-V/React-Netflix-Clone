import React, { useState } from 'react'
import './Login.css'
import logo from "../../assets/logo.png"
import {login ,signup} from "../../firebase"
import netflix_spinner from "../../assets/netflix_spinner.gif"
import { toast } from 'react-toastify';


function Login() {

    const [signState,setSignState] = useState("Sign In")
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [loading,setLoading] = useState(false)

    const user_auth = async (event)=> {
        event.preventDefault()

        const nameRegex = /^[A-Za-z\s]{2,}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{6,}$/;

        if (signState === "Sign Up") {

            if (!name.trim()) {
                toast.error("Name is required.");
                return;
            }
            if (!nameRegex.test(name.trim())) {
                toast.error("Name should contain only letters and be at least 2 characters.");
                return;
            }
        }

        if(!emailRegex.test(email)){
            toast.error("Please enter a valid email address.")
            return;
        }

        if(!passwordRegex.test(password)){
            toast.error("Password must include a letter, number, special character and be at least 6 characters.")
            return
        }

        setLoading(true);
        if (signState === "Sign In") {
            await login(email, password);
        } else {
            await signup(name, email, password);
        }
        setLoading(false);

    }

  return (
    loading ? <div className='login-spinner'>
        <img src={netflix_spinner} alt="" />
    </div>:
    <div className='login'>
      <img src={logo} className="login-logo" alt="" />
      <div className='login-form'>
        <h1>{signState}</h1>
        <form >
            {signState === "Sign Up" ? <input value={name} onChange={(e)=>{setName(e.target.value)}} type="text" placeholder='Enter Name' /> : <></> }
            <input type="Email" value={email} onChange={(e)=>{setEmail(e.target.value)}} placeholder='Enter Email' />
            <input type="password" value={password} onChange={(e)=>{setPassword(e.target.value)}} placeholder='Enter Password' />
            <button onClick={user_auth} type='submit'>{signState}</button>
            <div className='form-help'>
                <div className='remember'>
                    <input type="checkbox" />
                    <label htmlFor="">Remember Me</label>
                </div>
                <p>Need Help</p>
            </div>
        </form>
        <div className="form-switch">
            {signState === "Sign In" 
                ? <p>New to Netflix? <span onClick={()=>(setSignState("Sign Up"))}>Sign Up Now</span></p>
                : <p>Already have account? <span onClick={()=>(setSignState("Sign In"))}>Sign In Now</span></p> 
            }
        </div>
      </div>
    </div>
  )
}

export default Login
 