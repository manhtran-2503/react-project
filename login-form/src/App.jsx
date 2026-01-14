import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [showPassword, setShowPassword] = useState(true);

  function paswordShowHide() {
    if(showPassword){ 
      setShowPassword(false);
    }else{
      setShowPassword(true);
    }
  }

  return (
    <>
      <div className="title-container">
        <p className="title">Hello, welcome to my website</p>
      </div>
      <div className="input-container">
        <input placeholder="Email" />
        <div className="password-input-container">
          <input 
            placeholder="Password" 
            type={showPassword ? "password" : "text"}
          />
          <button 
            onClick={paswordShowHide}
          >
            {showPassword ? "Show" : "Hide"}
          </button>
        </div>
      </div>
      <div className="button-container">
        <button>Login</button>
        <button>Sign up</button>
      </div>
    </>
  );
}

export default App
