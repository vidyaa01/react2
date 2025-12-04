import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [username,Setusername] = useState('')

  const submitHandler = (e)=>{
    e.preventDefault()
    console.log("Submitted")
    console.log(username)
    Setusername('')
  }
  

  return (
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <input
          value={username}
          onChange={(e)=>{
            Setusername(e.target.value)
          }}
          className="px-4 py-3 bg-white m-5"
          type="text"
          placeholder="enter your name"
        />
        <button className="text-2xl m-5 bg-emerald-800 px-4 py-4 font-semibold rounded text-white">
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;
