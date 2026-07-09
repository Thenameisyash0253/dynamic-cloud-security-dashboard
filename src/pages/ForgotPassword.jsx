import { useNavigate } from "react-router-dom";


function ForgotPassword(){


const navigate = useNavigate();



function reset(e){

e.preventDefault();


alert("Reset Link Sent");


navigate("/");


}




return(

<div className="container">


<h2>Forgot Password</h2>



<form onSubmit={reset}>



<input
type="text"
placeholder="Enter Email"
/>




<button className="btn">

Reset Password

</button>




<p>

Remember Password?


<a onClick={()=>navigate("/")}>

 Login

</a>


</p>




</form>


</div>

)

}


export default ForgotPassword;