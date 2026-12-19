"use client"
import Roll from "@/components/rollButton";
import Tile from "@/components/tile";
// Import the functions you need from the SDKs you need
import { db } from "@/lib/firebaseClient";
import { getAuth, onAuthStateChanged, signInAnonymously } from "firebase/auth";
import { onChildAdded, onChildRemoved, onDisconnect, onValue, ref, set, type DatabaseReference } from "firebase/database";
import { useEffect, useState } from "react";
import { adjectives, animals, uniqueNamesGenerator } from "unique-names-generator";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration

const auth = getAuth();
let uid: string;
let playerRef: DatabaseReference;
let playerElems = {}
const colours = [
  "#3A86FF",
  "#FF006E",
  "#8338EC",
  "#FB5607",
  "#FFBE0B",
  "#06D6A0",
  "#118AB2",
  "#EF476F",
  "#073B4C",
  "#9B5DE5",
  "#00BBF9",
  "#F15BB5"
]
const allPlayerRef  = ref(db, "/players")

export default function Home() {


 const [id,setId] = useState("")
  const [players,setPlayers] = useState<any>({})

  useEffect(()=>{
    const unsusbscribe = onValue(allPlayerRef,(sh)=>{
          setPlayers(sh.val())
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
      color: `${uniqueNamesGenerator({dictionaries: [colours],length: 1})}`,
      turn: 1,
      position: 4,
      health: 100,
      online: true
    });


(function runGame() {

  const allturnsRef  = ref(db, "turn")


    onChildAdded(allPlayerRef, (sh)=>{
//every time a player joins
      //players.push(sh.val())
      //const addedPlayer = sh.val()
      // if(addedPlayer.id === uid){
       
    //  }
      //add a component for players ui
      
      //render player
     // playerElems[addedPlayer.id] = characterElems
    })



  onChildRemoved(allPlayerRef,(sh)=>{
//     const removedChild = sh.val().id

//     const seen = new Set();

// for (let i = 0; i < players.length; i++) {
//   const id = players[i].id;
//   if (seen.has(id)) {
//     players.splice(i, 1);
//     i--; 
//   } else {
//     seen.add(id);
//   }
// }
// players.filter((usr: { id: any; }) => usr.id == removedChild)
    

  })

})()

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

  return ()=> unsusbscribe()
  },[])
    

  if(!players[id]){
    return (
      <>
      <p>loading...</p>
      </>
    )
  }else{
          console.log(players[id].color)
    return(
      <main className="bg-sky-900 flex flex-wrap w-screen h-screen items-center justify-center">
      <div className="absolute top-3 left-3">
       <p>name: {players[id].name}</p>
       <p>health: {players[id].health}</p>
      </div>
      <Tile players={players} id={id} color={players[id].color}/>
      
      <div className="absolute bottom-3 right-3">
        <Roll />
      </div>
    </main>
    )
  }
}
