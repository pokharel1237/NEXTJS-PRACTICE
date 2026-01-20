"use client"
import { useState } from "react";

const DashboardPage = () => {
    const [name,setName]=useState("");
    
  return (
    <>
        <h1>Dashboard Page</h1>
        <input type="text" value={name} onChange={e=>setName(e.target.value)} />
        <h1>Hello {name}</h1>
    </>
  );
};

export default DashboardPage;