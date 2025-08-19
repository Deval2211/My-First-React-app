import React from "react";
import { useNavigate } from "react-router-dom";
function Login() {

    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const navigate = useNavigate();
    const doCheck = () => {
        const storedEmail = localStorage.getItem("Email");
        const storedPassword = localStorage.getItem("Password");

        if (email === storedEmail && password === storedPassword) {
            navigate("/Home");
        } else {
            alert("Invalid email or password.");
        }
    }



    return ( <>
        <h1>Login Page</h1>
        Email : <input type="text" name="email" onChange={(e)=>setEmail(e.target.value)}/>
        Password : <input type="text" name="Password" onChange={(e)=>setPassword(e.target.value)} />
        <input type="button" value="Login" onClick={doCheck} />
    </> );
}

export default Login;