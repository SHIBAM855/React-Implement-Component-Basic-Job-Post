import { useState } from "react";

const LoginForm = () => {

    const[name, setName] = useState("");

    const inputEvent = (event) =>{
        console.log(event.target.value);
        setName(event.target.value);
    }
    const btnEvent=(e) =>{
        alert("Your name is "+ name);
        e.preventDefault();
        setName(" ");
    }
  return (
    <div>
        
        <input type="text"  placeholder='Enter Your name' onChange={inputEvent} value={name}/>
        <button onClick={btnEvent}>Click me</button>

      
    </div>
  )
}

export default LoginForm