"use client";
import { useState } from "react";
import { ThemeContainer } from "./theme-container";
const ThemeProvider = ({children}:{children:React.ReactNode}) => {
    const [theme,setTheme]=useState("light");
  return (
   <>
    <ThemeContainer.Provider value={{theme,setTheme}}>
    {children}
    </ThemeContainer.Provider> 
   </> 
    
  );
};

export default ThemeProvider;