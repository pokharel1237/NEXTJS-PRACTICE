// app\CHATGPT\products\Userlist.tsx
"use client";

import { useState } from "react";

const Userlist = ({users}:{users:{id:number,name:string}[]}) => {
  const [input,setInput]= useState<string | null>(null);
  return (
    <>
    {users.map((item)=>{
      return<button  onClick={()=>setInput(item.name)} key={item.id}>{item.name}</button>
    })}
    <p>Selected:{input ?? "None"}</p>
      
    </>
  );
};

export default Userlist;
