import ThemeProvider from "./theme-provider";

const contextproviderLayout = ({children}:{children:React.ReactNode}) => {
  return (
    <>
      <p>this is a layout for context provider</p>
      <ThemeProvider>
        {children}
      </ThemeProvider>
    </>
  );
};

export default contextproviderLayout;