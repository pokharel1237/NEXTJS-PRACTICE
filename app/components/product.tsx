// import { resolve } from "path";

const Products = async() => {
    await new Promise((resolve)=>setTimeout(resolve,3000));
  return (
    <>
    <h1>Products</h1>      
    </>
  );
};

export default Products;