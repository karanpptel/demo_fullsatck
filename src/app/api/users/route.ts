import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@/lib/prisma";
import { formSchema } from "@/lib/validations/auth";


//const prisma = new PrismaClient();

export async function POST(req: NextRequest){

   try {
     const body = await req.json();
     
 
 
     const parsed = formSchema.safeParse(body);
     if(!parsed.success) {
         return NextResponse.json({error: parsed.error.issues}, {status: 400});
     }
 
     const {name, email, phone, address} = parsed.data;
 
     const exisiting = await prisma.user.findUnique({
         where: {email}
     });
 
     if(exisiting){
         return NextResponse.json({error: "user already exists"}, {status: 400});
     }
 
     const newUser = await prisma.user.create({
         data: {
             name: name,
             email: email,
             phone: phone,
             address: address || "",
         }
     })
 
     return NextResponse.json(newUser);
 
   } catch (error) {
        console.error("error creating user: ",error);
         return NextResponse.json({ error: "Error creating user" }, { status: 500 });
   }
    
}


export async function GET() {
    try {
        const user = await prisma.user.findMany();
        return NextResponse.json(user);
    } catch (error) {
        console.error("error while fetching user", error);
        return NextResponse.json({error: "error while fetching user"}, {status: 500});
    }
}