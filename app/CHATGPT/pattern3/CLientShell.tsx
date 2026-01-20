"use client";
import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
const ClientShell = ({children}:{children:React.ReactNode}) => {
    const [open,setOpen]=useState<boolean>(false);
  return (
    <>
    <Navbar setOpen={setOpen}/>
    <Sidebar open={open}/>    
    <main>{children}</main>
    </>
  );
};

export default ClientShell;