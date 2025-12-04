import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const submitHandler = (e)=>{
    e.preventDefault()
    console.log('submitted')
  }

  return (
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <input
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
