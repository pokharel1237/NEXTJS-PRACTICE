"use client";
import { useContext } from "react";
import { ThemeContainer } from "./theme-container";

const ToggleTheme = () => {
    const ctx=useContext(ThemeContainer);
     if (!ctx) {
    throw new Error("ToggleTheme must be used within ThemeProvider");
  }
    const {theme,setTheme}=ctx;
    const handleClick=()=>{
        setTheme(theme==="light"?"dark":"light")
    }
  return (
    <>
      <button onClick={handleClick}>Set Theme</button>
      <p>{theme}</p>
    </>
  );
};

export default ToggleTheme;