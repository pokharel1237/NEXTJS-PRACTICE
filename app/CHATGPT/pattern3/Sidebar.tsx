// import "server-only";
const Sidebar = ({open}:{open:boolean}) => {
  return (
    <>
    {open&&<p>This is a Sidebar</p>}
      
    </>
  );
};

export default Sidebar;