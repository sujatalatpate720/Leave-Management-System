import { useState } from "react";
import {useNavigate} from "react-router-dom";
function LoginPage()
{
    const[email, setEmail] = useState("sujata.latpate@gmail.com");
    const[password, setPassword] = useState("Sujata@123 ");
    const[error, setError] = useState("");

    const navigate = useNavigate();

    const handleSubmit = (e) =>{
        //1. stop  the browser from reload the page 
          e.preventDefault();

          if(email && password)
          {
            setError("");
            navigate("/dashboard");
          }
          else{
            setError("Invalid email or password");
          }
        }

    return(
        <div>
            <h1>Leave Management System</h1>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
            <label id={email}>Username</label>
            <br/>
            <input type={email} placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
            <br/>
            <label id={password}>Password</label>
            <br/> 
            <input type={password} placeholder="Password" onChange={(e)=>setPassword(e.target.value)} />
            <br/>
            <button>Submit</button>
            </form>
             {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    )
}

export default LoginPage;