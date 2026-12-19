
//lets do 10 tiles


//check if the player is in any of the ten tiles with 
const Tile = ({players,id,color}:any)=>{
const tiles = [1,2,3,4,5,6,7,8,9,10]

if(!players[id]){
    return(
        <>loading players...</>
    )
}else {
  return (
     <>
       {tiles.map((tile) => (
         <div key={tile} className="block">
          {tile}
           {players[id].position == tile?
           <div key={players[id]} className={
            color?
            `bg-[#8338EC] border-solid w-24 h-24 z-10 `:
            "bg-gray-500 w-24 h-24 z-10"
            }>
                 <p className="">{players[id].name}</p>
               </div>:<></>
                }
</div>
      ))}
     </>
  )}
}

export default Tile