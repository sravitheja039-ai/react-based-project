const RestuarantCard=({resData})=>{
    return(
        <div className="res-card">
            <img src={resData.cloudinaryImageId} alt={resData.name} />
            <h3>{resData.name}</h3>

            <h4>{resData.cousines}</h4>
            <h4>{resData.avgRating}</h4>
            <h4>{resData.costForTwo}</h4>
            <h4>{resData.areaName}</h4>
            
        </div>
    )
}

export default RestuarantCard