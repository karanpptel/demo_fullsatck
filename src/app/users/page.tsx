"use client"

import { FormData } from "@/lib/validations/auth";
import { useEffect, useState } from "react"

export default function UsersPage() {
    const [users, setUsers] = useState<FormData[]>([]);


    useEffect(() => {
        // const fetchUser = async () => {
        //     const res = await fetch("/api/users");
        //     const data = await res.json();
        //     setUsers(data);
        // }
        // fetchUser();

        const fetchUsers = async () => {
            const res = await fetch("/api/users");
            const data = await res.json();
            setUsers(data);
        }
        fetchUsers();
    },[])




    return(
        <div className="p-10 max-w-lg mx-auto">
            <h1 className="text-2xl font-bold mb-6 text-black">All Users</h1>
            <div className="space-y-2">
                {users.map((user, index) => (
                    <div key={index} className="p-4 text-black border rounded shadow">
                        <p className="font-bold">{user.name}</p>
                        <p>{user.email}</p>
                        <p>{user.address}</p>
                    </div>
                ) )}
            </div>
        </div>
    )
}