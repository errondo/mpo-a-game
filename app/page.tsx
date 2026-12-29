"use client"
import Tile from "@/components/tile";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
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
          Object.values(sh.val()).map((usr:any)=> {
            if(!usr.eliminated) {return(usr.id)}else{return;}
            }
        ).filter(Boolean)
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
      name: uniqueNamesGenerator({dictionaries: [adjectives,animals],length:2,separator: " "}),
      isTurn: true,
      position: 1,
      health: 20,
      eliminated: false,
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
      <div className="flex flex-row w-screen gap-5 h-screen items-center justify-center">
        
          <p>Loading...</p>
          <Spinner />
       
      </div>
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
      <main className="bg-gray-800  flex flex-wrap w-screen h-screen items-center justify-center">
        <Card className="m-32">
          <CardHeader>
            <CardTitle className="my-auto">Your Player Card</CardTitle>
          <CardDescription>Your Name: <b className="text-purple-500">{players[id].name}</b> </CardDescription>
          </CardHeader>
          <CardContent>
            <p>health: <span className="text-lg font-bold">{players[id].health}</span></p>
       <p>current Turn belongs to: <span className="text-lg font-bold">{players[currTurn[cTurn]].name == players[id].name? "you":
       players[currTurn[cTurn]].name
       }
       </span></p>
       <Separator className={"mt-3"}/>
       <div className="flex mt-3 items-center justify-evenly">
        <Button className="bg-amber-500" onClick={()=>{
              if(id == currTurn[cTurn]){
                let rndm = Math.floor(Math.random()*6) +1
                console.log(currTurn)
                setRoll(rndm);
                setRollstat(true)
                handleRoll(rndm)
                handleTurn()
                toast.add({
                  title: "you rolled!!",
                  description: "your turn is over"
                })
              }else{
                console.log(id,currTurn[cTurn],cTurn)
              }
               }
            }
              >roll dice</Button>
            <p className="text-amber-500 font-bold text-lg">{roll}</p>
            </div>
          <Separator className={"mt-3"}/>
          </CardContent>
       <CardFooter className="flex items-center justify-center">
       {players[id].eliminated? <>YOU ARE OUT</>:<></>}
       {currTurn.length == 1 && currTurn[0]== id?<p className="text-black p-3 bg-green-500 my-auto font-lg ">YOU ARE THE WINNER</p>:<></>}
       </CardFooter>
       
        </Card>
          
     
      <Tile players={players} id={id} />
      
      
    </main>
    )
  }
}
