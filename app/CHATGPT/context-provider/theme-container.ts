import { createContext } from "react";
export const ThemeContainer=createContext<{theme:string,setTheme:React.Dispatch<React.SetStateAction<string>>}|null>(null);