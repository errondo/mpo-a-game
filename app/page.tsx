"use client"
import Roll from "@/components/rollButton";
// Import the functions you need from the SDKs you need
import Tile from "@/components/tile";
import { db } from "@/lib/firebaseClient";
import { getAuth, onAuthStateChanged, signInAnonymously } from "firebase/auth";
import { onChildAdded, onChildRemoved, onDisconnect, onValue, ref, set, type DatabaseReference } from "firebase/database";
import { useEffect, useState } from "react";
import { useList } from "react-firebase-hooks/database";
import { adjectives, animals, uniqueNamesGenerator } from "unique-names-generator";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration

const auth = getAuth();
let uid: string;
let playerRef: DatabaseReference;
let playerElems = {}
const colours = [
  "sky","blue","red","yellow","orange","amber","cyan","mist","lime","gray","green","indigo"
]
const allPlayerRef  = ref(db, "/players")
// const Mapper = ()=> {
//   const tiles = [1,2,3,4,5,6,7]
//   return (
//     <>
//       {tiles.map((tile) => (
//         <div key={tile} className="block">
//           {tile}
//           {players.filter((player: { position: number; }) => player.position === tile).map((player: { id: Key | null | undefined; color: any; name: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }) => (
//               <div key={player.id} className={`bg-${player.color}-900 aspect-square w-6 z-10 rounded-full`}>
//                 <p className="mb-10">{player.name}</p>
//               </div>
//             ))}
//         </div>
//       ))}
//     </>
//   )
// }

function player(name: string, color:string) {
  return (
    <>
    <div className={`bg-${color}-900 bg- aspect-square w-6 rounded-full`}>
      <p className="mb-10">{name}</p>
    </div>
    </>
  )
}





export default function Home() {
  let uid:string
 const [snapshot, loading, error] = useList(allPlayerRef)
  const [players,setPlayers] = useState<any>({})
   if(loading){
    console.log("loading...")
  } else if(error){
     console.log("an error occured")
     console.log(error)
   }else if(snapshot){
     console.log("current user is")
     
   }
  useEffect(()=>{
    const unsusbscribe = onValue(allPlayerRef,(sh)=>{
          setPlayers(sh.val())
    })
    onAuthStateChanged(auth, (user) => {


  if (user) {
    uid = user.uid
    playerRef = ref(db, "players/" + uid)
    onDisconnect(playerRef).remove();
    set(playerRef ,{
      id: uid,
      name: `${uniqueNamesGenerator({dictionaries: [adjectives,animals],length:2,separator: " "})}`,
      color: `${uniqueNamesGenerator({dictionaries: [colours],length: 1})}`,
      turn: 1,
      position: 1,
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
    

          console.log(players)
  
  return (
    <main className="bg-sky-900 flex flex-wrap w-screen h-screen items-center justify-center">
      <div className="absolute top-3 left-3">
       
      </div>
      
        <Tile />
      
      <div className="absolute bottom-3 right-3">
        <Roll />
      </div>
    </main>
  );
}
