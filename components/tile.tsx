
//lets do 10 tiles

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Separator } from "./ui/separator"



//check if the player is in any of the ten tiles with 
const Tile = ({players,id}:any)=>{
const tiles = [1,2,3,4,5]
const tiles2 = [6,7,8,9,10]

if(!players[id]){
    return(
        <>loading players...</>
    )
}else {
  
  return (
     <div className="flex flex-col">
       <div className="flex flex-row gap-2">
         {tiles.map((tile) => (
          <Card key={tile} className="aspect-square min-w-48 min-h-48 border-2" >
            <CardHeader className="flex justify-center">
              <CardTitle  className="my-auto">
              {tile}
            </CardTitle>
            </CardHeader>
         
            <CardContent>
              {Object.values(players).map((usr:any) => usr.position == tile && !usr.eliminated?<div key={usr.id}>
            <div className="flex mt-2 flex-row justify-evenly gap-3 items-center">
                   <p className="text-indigo-500 font-bold">{usr.name}</p>
                 <Separator className={"mt-2 bg-green-700"} orientation={"vertical"} />
                   <p className="text-green-500">{usr.health}</p>
                 </div>
                 </div>
                 :
                 <div key={usr.id}></div>
          )}
            </CardContent>
          </Card>
         ))}
       </div>
       <div className="flex flex-row gap-2">
         {tiles2.map((tile) => (
          <Card key={tile} className="aspect-square  min-w-48 min-h-48 border-2" >
            <CardHeader className="flex justify-center">
              <CardTitle  className="my-auto">
              {tile}
            </CardTitle>
            </CardHeader>
         
            <CardContent>
              {Object.values(players).map((usr:any) => usr.position == tile && !usr.eliminated?<div key={usr.id}>
            <div className="flex mt-2 flex-row justify-evenly gap-3 items-center">
                   <p className="text-indigo-500 font-bold">{usr.name}</p>
                 <Separator className={"mt-2 bg-green-700"} orientation={"vertical"} />
                   <p className="text-green-500">{usr.health}</p>
                 </div>
                 </div>
                 :
                 <div key={usr.id}></div>
          )}
            </CardContent>
          </Card>
         ))}
       </div>
        
     </div>
  )}
}

export default Tile