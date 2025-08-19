import React from "react";  
function Signup() {

  const [name, setName] = React.useState("");
  const [mobile, setMobile] = React.useState(""); 
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const doProcess =() => {
    localStorage.setItem("Name", name);
    localStorage.setItem("Mobile", mobile); 
    localStorage.setItem("Email", email);
    localStorage.setItem("Password", password);
    alert("Signup successful!");  

  }

  return (<>
    <h1>Signup Page</h1>
    Name : <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} />
    Mobile : <input type="text" name="mobile" value={mobile} onChange={(e) => setMobile(e.target.value)}  />
    Email : <input type="text" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
    Password : <input type="text" name="Password" value={password} onChange={(e) => setPassword(e.target.value)}/>
    <input type="button" value="Signup" onClick={doProcess} />
  </>  );
}

export default Signup;