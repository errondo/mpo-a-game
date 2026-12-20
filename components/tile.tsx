
//lets do 10 tiles



//check if the player is in any of the ten tiles with 
const Tile = ({players,id}:any)=>{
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
          {Object.values(players).map((usr:any) => usr.position == tile?
          <div key={usr.id} className={`bg- border-solid w-24 h-24 z-10 `}>
                 <p className="">{usr.name}</p>
                 <p className="text-green-500">{usr.health}</p>
               </div>:<div key={usr.id}></div>
        )}
           
</div>
      ))}
     </>
  )}
}

export default Tile