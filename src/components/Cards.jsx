function Cards({

dashboardData,

deleteCard

}){


return(

<section className="cards">


{

dashboardData.map((item,index)=>(


<div
className="card"
key={index}
>


<h3>

{item.title}

</h3>



<h1>

{item.count}

</h1>



<p>

{item.text}

</p>




<button

onClick={()=>deleteCard(index)}

>

❌

</button>



</div>


))

}


</section>

)

}


export default Cards;