import { useState } from "react";

import { useNavigate } from "react-router-dom";


function Navbar(){


const navigate = useNavigate();


const [open,setOpen]=useState(false);


const [edit,setEdit]=useState(false);


const [user,setUser]=useState(

JSON.parse(localStorage.getItem("user"))

);


// Save Profile

function saveProfile(){

localStorage.setItem(

"user",

JSON.stringify(user)

);


setEdit(false);


alert("Profile Updated");

}


// Logout

function logout(){


const confirmLogout = window.confirm(
"Are you sure you want to logout?"
);


if(confirmLogout){


localStorage.removeItem("isLogin");


navigate("/");


}


}



return(

<nav className="navbar">


{/* Logo */}

<h2 className="logo">

CloudGuard

</h2>



{/* Links */}

<ul>


<li onClick={()=>navigate("/home")}>

Home

</li>


<li onClick={()=>navigate("/about")}>

About

</li>


<li onClick={()=>navigate("/services")}>

Services

</li>


<li onClick={()=>navigate("/contact")}>

Contact

</li>


</ul>




{/* Profile */}

<div className="profile-menu">


<div

className="profile-icon"

onClick={()=>setOpen(!open)}

>

👤

</div>



{

open &&


<div className="dropdown">


{

edit ?


<>


<input

value={user.name}

onChange={(e)=>

setUser({

...user,

name:e.target.value

})

}

/>


<input

value={user.email}

onChange={(e)=>

setUser({

...user,

email:e.target.value

})

}

/>



<input

value={user.mobile}

onChange={(e)=>

setUser({

...user,

mobile:e.target.value

})

}

/>



<button onClick={saveProfile}>

Save

</button>


</>


:


<>


<h3>

{user.name}

</h3>


<p>

{user.email}

</p>


<p>

{user.mobile}

</p>



<button onClick={()=>setEdit(true)}>

Edit Profile

</button>



<button onClick={logout}>

Logout

</button>



</>


}


</div>


}


</div>


</nav>

)

}


export default Navbar;