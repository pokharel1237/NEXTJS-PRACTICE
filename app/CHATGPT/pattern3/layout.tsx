import ClientShell from "./CLientShell";

const Layout = ({children}:{children:React.ReactNode}) => {
  return (
    <>
     <ClientShell>
        {children}
        </ClientShell> 
    </>
  );
};

export default Layout;