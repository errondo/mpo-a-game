"use client"
import Tile from "@/components/tile";
// Import the functions you need from the SDKs you need
import { db } from "@/lib/firebaseClient";
import { getAuth, onAuthStateChanged, signInAnonymously } from "firebase/auth";
import { onDisconnect, onValue, ref, set, type DatabaseReference } from "firebase/database";
import { useEffect, useState } from "react";
import { adjectives, animals, uniqueNamesGenerator } from "unique-names-generator";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration

const auth = getAuth();
let playerRef: DatabaseReference;
let PlayerArray: DatabaseReference;
let playerTurnRef: DatabaseReference;
const allPlayerRef  = ref(db, "/players")
const initTurns = ref(db,"/turn")

export default function Home() {

const [roll,setRoll] = useState(0)
const [id,setId] = useState("")
const [players,setPlayers] = useState<any>({})
const [rollstat,setRollstat]=useState(false)
const [currTurn,setCurrTurn] = useState<any>([])
const [cTurn,setTurnInd] = useState(0)
    
async function handleTurn(){
      const response = await fetch('/api/turn', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const data = await response.json();
      return JSON.stringify(data)
    }

  useEffect(()=>{
    handleTurn()
   

    const getTurn = onValue(initTurns,(sh)=>{
          setTurnInd(sh.val().turn)
    })
    
    const unsusbscribe = onValue(allPlayerRef,(sh)=>{
          setPlayers(sh.val())
          setCurrTurn(
          Object.values(sh.val()).map((usr:any )=> (usr.id))
          )
    })
    PlayerArray = ref(db,"array")
    set(PlayerArray,{
      array: []
    })
    playerTurnRef = ref(db,"turn")
    set(playerTurnRef,{
      turn: 0
    })
    onAuthStateChanged(auth, (user) => {

    

  if (user) {
    let uid = user.uid
    setId(uid)

    playerRef = ref(db, "players/" + uid)
    onDisconnect(playerRef).remove();
    set(playerRef ,{
      id: uid,
      name: `${uniqueNamesGenerator({dictionaries: [adjectives,animals],length:2,separator: " "})}`,
      isTurn: true,
      position: 1,
      health: 100,
      online: true
    });

    // ...
  } else {
    // User is signed out
    // ...
  }
});

    signInAnonymously(auth).then(() => {

  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    // ...
    console.log(errorCode,errorMessage)
  });

  return ()=> {
    unsusbscribe()
    getTurn()
  }
  },[])
    

  if(!players[id]){
    return (
      <>
      <p>loading...</p>
      </>
    )
  }else{
    async function handleRoll(r:number){
 const response = await fetch('/api/roll', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          playerID: players[id].id,
          nextMove: r,
        }),
      });
      const data = await response.json();
      console.log(JSON.stringify(data))
    }
    return(
      <main className="bg-sky-900 flex flex-wrap w-screen h-screen items-center justify-center">
      <div className="absolute top-3 left-3">
       <p>name: {players[id].name}</p>
       <p>health: {players[id].health}</p>
      </div>
      <Tile players={players} id={id} />
      
      <div className="absolute bottom-3 right-3">
         <div className="absolute w-10 flex-row justify-center items-center bottom-5 right-5">
            <button className="bg-amber-500" onClick={()=>{
              if(players[id].id == currTurn[cTurn]){
                let rndm = Math.floor(Math.random()*6) +1
                console.log(currTurn)
                setRoll(rndm);
                setRollstat(true)
                handleRoll(rndm)
                handleTurn()
              }else{
                console.log(players[id].id,currTurn[cTurn])
              }
               }
            }
              >roll dice</button>
            <p>{roll}</p>
            <p>{rollstat?
            <>
            you rolled
            {setTimeout(()=>{setRollstat(false)},2000)}
            </>:<>
            </>
            }</p>
        </div>
      </div>
    </main>
    )
  }
}
