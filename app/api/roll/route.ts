import { adminRtdb } from "@/lib/firebaseAdmin";
import { ServerValue } from "firebase-admin/database";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try{
        const {playerID,nextMove} = await request.json()
        
        const updates: any= {};
        const playersRef = adminRtdb.ref("players");
        const plyrsRef:any = await playersRef.get();
        const idarray:any = [];
        let turnIndex = 0;

        if(!plyrsRef.exists()) return;

        Object.values(plyrsRef.val()).map((usr:any)=>{
            idarray.push(usr.id)
        })

    //     if(playerID !== idarray[turnIndex]){
    //     console.log("not ur turn "+playerID+" "+idarray[turnIndex])
    //     throw new Error("not ur turn")
    // } 
        updates[`players/${playerID}/position`] = ServerValue.increment(nextMove)

        if(plyrsRef.val()[playerID].position + nextMove > 10){
            console.log(plyrsRef.val()[playerID].position)
            Object.values(plyrsRef.val()).forEach((ch:any)=>{
                updates[`players/${ch.id}/position`] = 1
                if(ch.id !== playerID){
                     updates[`players/${ch.id}/health`] = ch.health - (10-ch.position)
                }
            })

        }
    
        
        
        if(turnIndex<idarray.length){
            turnIndex++
        }else{
            turnIndex=0
        }
        console.log("u rolled \n"+playerID+" "+idarray[turnIndex])
        await adminRtdb.ref().update(updates);
        console.log(idarray)


        return NextResponse.json({ success: true });
    }catch (error){
        console.log(error)
        return NextResponse.json({ error: 'sum ting wong n cant update' }, { status: 500 });
    }
}

