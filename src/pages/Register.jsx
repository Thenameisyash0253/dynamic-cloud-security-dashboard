import {useState} from "react";

import {useNavigate} from "react-router-dom";



function Register(){


const navigate = useNavigate();



const [data,setData]=useState({

name:"",

username:"",

email:"",

mobile:"",

pass:"",

cpass:""

});

const [showPass,setShowPass]=useState(false);

const [message,setMessage]=useState("");

function change(e){


setData({

...data,

[e.target.name]:e.target.value

});


}

function submit(e){


e.preventDefault();



// Empty validation

if(

data.name === "" ||

data.username === "" ||

data.email === "" ||

data.mobile === "" ||

data.pass === "" ||

data.cpass === ""

){


setMessage("Please fill all fields");

return;


}




// email validation


const emailCheck = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


if(!emailCheck.test(data.email)){


setMessage("Enter valid email");

return;


}

// mobile validation

const mobileCheck = /^[6-9][0-9]{9}$/;


if(!mobileCheck.test(data.mobile)){


setMessage("Enter valid mobile number");

return;


}


// password validation


if(data.pass.length < 6){

setMessage("Password minimum 6 characters");

return;

}




// confirm password


if(data.pass !== data.cpass){


setMessage("Password Not Match");

return;


}





localStorage.setItem(

"user",

JSON.stringify(data)

);

setMessage("Register Success");


setTimeout(()=>{

navigate("/");

},1000);


}






return(


<div className="container">



<h2>Register</h2>



<form onSubmit={submit}>

<input

name="name"

placeholder="Full Name"

onChange={change}

/>

<input

name="username"

placeholder="Username"

onChange={change}

/>

<input

name="email"

placeholder="Email"

onChange={change}

/>



<input

name="mobile"

placeholder="Mobile Number"

onChange={change}

/>

<input

name="pass"

type={showPass ? "text" : "password"}

placeholder="Password"

onChange={change}

/>


<span

onClick={()=>setShowPass(!showPass)}

>

{showPass ? "🙈" : "👁️"}

</span>


<input

name="cpass"

type={showPass ? "text" : "password"}

placeholder="Confirm Password"

onChange={change}

/>

{

message &&

<p className="error">

{message}

</p>

}

<button className="btn">

Register

</button>




<p>

Already have account?



<a onClick={()=>navigate("/")}>

Login

</a>



</p>




</form>



</div>


)

}



export default Register;