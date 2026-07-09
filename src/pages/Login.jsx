import { useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";

function Login(){


const navigate = useNavigate();
useEffect(()=>{


const checkLogin = localStorage.getItem("isLogin");


if(checkLogin){


navigate("/home");


}


},[]);

const [login,setLogin]=useState({

userid:"",

pass:""

});

const [showPass,setShowPass]=useState(false);

const [error,setError]=useState("");

const [loading,setLoading]=useState(false);

const handleLogin=(e)=>{
e.preventDefault();
setLoading(true);

// Empty check


if(
login.userid === "" ||
login.pass === ""
){

setError("Please fill all fields");

setLoading(false);

return;

}



// Email format check


const emailCheck = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


// if(!emailCheck.test(login.email)){
// setError("Enter valid email");
// setLoading(false);

// return;


// }




// Get saved user


const savedUser = JSON.parse(

localStorage.getItem("user")

);





// Login check


if(

savedUser &&

(

savedUser.email === login.userid ||

savedUser.mobile === login.userid ||

savedUser.username === login.userid

)

&&

savedUser.pass === login.pass

){

setError("");


localStorage.setItem(
"isLogin",
"true"
);



setTimeout(()=>{


navigate("/home");


},1000);


}


else{


setError("Invalid Login Details");
setLoading(false);

}



}



return(

<div className="container">


<h2>Login</h2>


<form onSubmit={handleLogin}>


<label>Email / Username / Mobile</label>


<div className="input-box">


<input
type="text"
placeholder="Enter Email / Username / Mobile"

onChange={(e)=>

setLogin({
...login,
userid:e.target.value
})

}

/>

<img src="/email.jpg" className="icon"/>


</div>




<label>Password</label>


<div className="input-box">


<input

type={showPass ? "text" : "password"}

placeholder="Enter Password"

onChange={(e)=>

setLogin({
...login,
pass:e.target.value
})

}

/>
<span

className="eye-icon"

onClick={()=>setShowPass(!showPass)}

>

{showPass ? "🙈" : "👁️"}

</span>

<img src="/lock.jpg" className="icon"/>


</div>




<div className="d2">


<label>

<input type="checkbox"/>

Remember Me

</label>



<a onClick={()=>navigate("/forgot")}>

Forgot Password?

</a>


</div>


{
error &&

<p className="error">

{error}

</p>

}

<button 
className="btn"
disabled={loading}
>

{
loading ? "Logging in..." : "Login"
}

</button>



<p>

Don't Have Account?


<a onClick={()=>navigate("/register")}>

 Register

</a>


</p>



</form>


</div>

)

}


export default Login;