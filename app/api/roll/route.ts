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

       
        
        updates[`players/${playerID}/position`] = ServerValue.increment(nextMove)

        if(plyrsRef.val()[playerID]?.position + nextMove > 10){
            Object.values(plyrsRef.val()).forEach((ch:any)=>{
                updates[`players/${ch.id}/position`] = 1
                if(ch.id !== playerID){
                    if(ch.health - (10-ch.position) > 0){
                     updates[`players/${ch.id}/health`] = ch.health - (10-ch.position)
                    }else{

                     updates[`players/${ch.id}/health`] = 0
                    updates[`players/${ch.id}/eliminated`] = true
                    }
                }
            })

        }
      //  console.log("u rolled \n"+playerID+" "+idarray[turnIndex])
        await adminRtdb.ref().update(updates,()=>console.log("updated"));
       // console.log(idarray)


        return NextResponse.json({ success: true });
    }catch (error){
        console.log(error)
        return NextResponse.json({ error: 'sum ting wong n cant update' }, { status: 500 });
    }
}

