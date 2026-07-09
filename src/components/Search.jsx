function Search({

search,

setSearch

}){


return(

<div className="search-box">


<input

placeholder="Search Widgets..."

value={search}


onChange={(e)=>

setSearch(e.target.value)

}

/>



</div>

)

}


export default Search;