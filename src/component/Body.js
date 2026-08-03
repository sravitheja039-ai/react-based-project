import RestuarantCard from "./RestuarantCard"
import resList from "./utils/Data"
import { useState } from "react"


const Body=()=>{
  const [listofResturant,setlistofResturant]=useState(resList)

    return(
        <div className="body">
        <div className="search">
          <button className="btn-id" onClick={()=>{
            const filterList=listofResturant.filter((res)=>res.avgRating>4)
            setlistofResturant(filterList)

          }
          }>Top Rated Resturant</button></div>
        <div className="res-container">{
         listofResturant.map((restaurant) => (
  <RestuarantCard
    key={restaurant.id}
    resData={restaurant}
  />
))}
</div>
</div>
)}

export default Body