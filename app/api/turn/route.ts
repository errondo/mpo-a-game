import { adminRtdb } from "@/lib/firebaseAdmin";
import { ServerValue } from "firebase-admin/database";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    try{

        const updates: any= {};
        const playersRef = adminRtdb.ref("players");
        const playersTurnRef = adminRtdb.ref("turn");
        const turns = await playersTurnRef.get()
        const plyrsRef:any = await playersRef.get();
        const idarray:any = [];
        
                if(!plyrsRef.exists()) return NextResponse.json("nothing here yet");
        
                    console.log(turns.val())
                Object.values(plyrsRef.val()).map((usr:any)=>{
                    if(!usr.eliminated){
                    idarray.push(usr.id)
                    }
                })
                updates["array/array"] = idarray
                if(turns.val().turn<idarray.length-1){
                 updates["turn/turn"] = ServerValue.increment(1)
            }else{
                updates["turn/turn"] = 0
            }


                 await adminRtdb.ref().update(updates,()=>console.log("updated turns"));
                    return NextResponse.json(idarray);

    }catch (error){
            console.log(error)
            return NextResponse.json({ error: 'sum ting wong n no turns' }, { status: 500 });
        }
}