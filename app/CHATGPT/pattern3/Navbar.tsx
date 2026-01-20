const Navbar = ({setOpen}:{setOpen: React.Dispatch<React.SetStateAction<boolean>>}) => {
  return (
    <>
    <p>This is a navbar</p>
    <button onClick={()=>setOpen(prev=>!prev)}>CLick</button>  
      
    </>
  );
};

export default Navbar;