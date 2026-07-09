function AddCard({

newCard,

setNewCard,

addCard

}){


return(


<div className="add-card">


<input

placeholder="Widget Name"

value={newCard.title}


onChange={(e)=>

setNewCard({

...newCard,

title:e.target.value

})

}

/>



<input

placeholder="Widget Value"

value={newCard.count}


onChange={(e)=>

setNewCard({

...newCard,

count:e.target.value

})

}

/>


<button onClick={addCard}>

Add Widget

</button>


</div>

)

}


export default AddCard;