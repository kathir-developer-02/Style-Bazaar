import React from "react";
import './CSS/SignInSignUp.css'


const SignInSignUp = ()=>{

  return(
    <>
      <div className="signinsignup">
        <div className="signinsignup-container p-3">
          <h1 className="text-center"><u>Sign Up</u></h1>
          <div className="input-fields d-flex flex-column">
            <input type="text" placeholder="Enter Your Name" />
            <input type="email" placeholder="Enter Your Email" />
            <input type="password" placeholder="Password" />
            
          </div>
          <div className="agree-box d-flex align-items-start">
            <input type="checkbox" className="mt-2" />
            <p>By continuing, i agree to the terms of use & privacy policy.</p>
          </div>
          <div className="text-center">
            <button>Continue</button>
          </div>
           <p className="login text-center">Already have an account? <span>Login here</span></p>
        </div>
      </div>
    </>
  )
}


export default SignInSignUp;