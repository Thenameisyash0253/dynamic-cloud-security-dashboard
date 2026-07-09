
import { useState,useEffect } from "react";

import { useNavigate } from "react-router-dom";

import Cards from "../components/Cards";

import AddCard from "../components/AddCard";

import Search from "../components/Search";

function Home(){


const navigate = useNavigate();

const [user,setUser]=useState(

JSON.parse(localStorage.getItem("user"))

);

const [dashboardData,setDashboardData]=useState(

JSON.parse(localStorage.getItem("cards"))

||

[

{
title:"Projects",
count:5,
text:"Your active projects"
},

{
title:"Tasks",
count:12,
text:"Pending tasks"
},

{
title:"Messages",
count:20,
text:"Unread messages"
}

]

);

useEffect(()=>{


localStorage.setItem(

"cards",

JSON.stringify(dashboardData)

);


},[dashboardData]);

const [newCard,setNewCard]=useState({

title:"",

count:""

});

const [search,setSearch]=useState("");

function addCard(){


setDashboardData([

...dashboardData,


{
title:newCard.title,

count:newCard.count,

text:"Custom Card"

}


]);
 

setNewCard({

title:"",

count:""

});


}

function deleteCard(index){


const updatedCards = dashboardData.filter(

(item,i)=> i !== index

);


setDashboardData(updatedCards);


}

return(

<div className="home">

{/* <Navbar/> */}

{/* Hero Section */}


<section className="hero">


<h1>

Welcome, {user.username} 👋

</h1>



<p>

Manage your cloud security dashboard


</p>



<button onClick={()=>navigate("/explore")}>

Explore More

</button>


</section>




<AddCard

newCard={newCard}

setNewCard={setNewCard}

addCard={addCard}

/>

<Search

search={search}

setSearch={setSearch}

/>

<Cards

dashboardData={

dashboardData.filter((item)=>

item.title.toLowerCase()
.includes(search.toLowerCase())

)

}

deleteCard={deleteCard}

/>



<footer>

<p>

© 2026 MyWebsite

</p>

</footer>




</div>

)

}



export default Home;