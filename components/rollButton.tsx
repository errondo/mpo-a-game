 "use client"

import { useState } from "react"

let rndmRoll:number
 const Roll = ({players,id}:any) =>{
const [roll,setRoll]=useState(0)
const [rollstat,setRollstat]=useState(false)
function handleRollAndTurn(){

}
    return (
        <div className="absolute w-10 flex-row justify-center items-center bottom-5 right-5">
            <button className="bg-amber-500" onClick={()=>{
                setRoll(Math.floor(Math.random()*6) +1);
                setRollstat(true)} 
                
                }>roll dice</button>
            <p>{roll}</p>
            <p>{rollstat?
            <>
            you rolled
            {setTimeout(()=>{setRollstat(false)},2000)}
            </>:<>
            </>
            }</p>
        </div>
    )
 }
 export default Roll