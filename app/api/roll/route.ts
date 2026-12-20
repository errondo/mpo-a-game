import { adminRtdb } from "@/lib/firebaseAdmin"
import { ServerValue } from "firebase-admin/database"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
    try{
        const {playerID,nextMove} = await request.json()
        
        const updates: any= {}
        updates[`players/${playerID}/position`] = ServerValue.increment(nextMove)
        console.log(updates[`players/${playerID}/position`])

        await adminRtdb.ref().update(updates);

        return NextResponse.json({ success: true });
    }catch (error){
        console.log(error)
        return NextResponse.json({ error: 'sum ting wong n cant update' }, { status: 500 });
    }
}

