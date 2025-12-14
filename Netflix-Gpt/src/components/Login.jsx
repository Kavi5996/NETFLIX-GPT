import { useRef, useState } from "react";
import Header from "./Header";
import {ValidateForm} from "../utils/validateForm"
const Login = () => {
    const[isSignInForm,setIsSignInForm] = useState(true)
    const[errorMessage, setErrorMessage] = useState(null)
     const emailRef = useRef(null);
    const passRef = useRef(null);
    const handletoggleSignIn = () => {
         setIsSignInForm(!isSignInForm)
    }
    const handleButtonClick = () => {
       const data = ValidateForm(emailRef.current.value, passRef.current.value);
        setErrorMessage(data)
    }
  
    
    
    return(
        <div>
            <Header />
            <div className="absolute">
                  <img src="https://assets.nflxext.com/ffe/siteui/vlv3/29b665f6-0a62-4745-b9c2-f617fb7eadc6/web/IN-en-20251208-TRIFECTA-perspective_c78aea89-8f13-4e2c-ba7a-f9b40f53bf8c_large.jpg"
            alt="bg-image" />
            </div>
            <form onSubmit={(e) =>e.preventDefault()} className="w-3/12 absolute p-12 bg-black my-36 mx-auto right-0 left-0 text-white bg-opacity-80">
            <h1 className="font-bold text-3xl py-4">{isSignInForm ? "Sign In" : "Sign Up"}</h1>
                {isSignInForm && <input type="text" placeholder="Enter Full Name"  className="p-4 my-4 w-full bg-gray-700"/>}
                <input ref={emailRef} type="text" placeholder="Enter your Email Address"  className="p-4 my-4 w-full bg-gray-700"/>
                <input ref={passRef} type="password" placeholder="Enter your password" className="p-4 my-4 w-full bg-gray-700" />
                <p className="text-red-500 font-bold text-lg py-2">{errorMessage}</p>
                <button className="p-4 my-6 bg-red-700 w-full rounded-lg " onClick={handleButtonClick}>Sign In</button>
                <p className="py-4 cursor-pointer" onClick={handletoggleSignIn}>{isSignInForm ? "New to Netflix ? Sign Up" : "Already a user please Sign In" }</p>
            </form>
             
        </div>
    )
}

export default Login;