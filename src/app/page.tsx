"use client"

import { zodResolver } from "@hookform/resolvers/zod";
import {SubmitHandler, useForm} from "react-hook-form";
import { formSchema, FormData } from "@/lib/validations/auth";
import { useState } from "react";


export default function Home() {

  const [loading, setLoading] = useState(false);
 

  const {
    register,
    handleSubmit,
    reset,
    formState: {isSubmitting, errors},
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
    }
  });


  const onSubmitLocal = (data: FormData) => {
    const existing = JSON.stringify(localStorage.getItem("users") || "[]");
    const updated = [...existing, data];
    localStorage.setItem("users", JSON.stringify(updated));
    console.log("saved locally:", updated);
    alert("User data is saved Locally");
    reset();
  }


  const onSubmitApi: SubmitHandler<FormData> = async (data) => {
    try {
      setLoading(true)
      const res = await fetch("api/users",{
        method: "POST",
        headers: {"content-type": "application/json"},
        body: JSON.stringify(data),
      });
  
      const result = await res.json();
      console.log("saved in DB:", result);
      alert("Saved in DB");
      reset();
    } catch (error) {
      console.error(error);
    }finally{
      setLoading(false);
    }
  }


  return(
    <div className="p-10 max-w-lg mx-auto">
      <h1>User Form</h1>

      <form 
      onSubmit={handleSubmit(onSubmitApi)}
      className="p-6 border space-y-4 rounded shadow">


        <div>
          <label className="block">Name</label>
          <input 
           type="name"
           placeholder="Enter Name"
           {...register("name")}
          />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block">Email</label>
          <input 
          type="email"
          placeholder="Enter Emial"
          {...register("email")}
          />
           {errors.email && <p className="text-red-500">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block">Phone</label>
          <input 
          type="tel"
          placeholder="Enter Phone no"
          {...register("phone")}
          />
          {errors.phone && <p className="text-red-500">{errors.phone.message}</p> }
        </div>

        <div>
          <label className="block">address</label>
          <textarea
          {...register("address")}
          placeholder="Enter address"

          />
          {errors.address && <p className="text-red-500">{errors.address.message}</p> }
        </div>


        <div className="flex gap-6">
          <button 
          type="button" 
          className="bg-gray-500 text-white px-4 py-2 rounded"
          onClick={handleSubmit(onSubmitLocal)}>
          save local
          </button>
          <button
          type="submit"
          className="bg-gray-700 text-white px-4 py-2 rounded"
          disabled={isSubmitting}>
            {loading ? "Saving.." : "saved User"}</button>
        </div>
      </form>
    </div>
  )
}
