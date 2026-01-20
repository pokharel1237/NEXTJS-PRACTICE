import Products from "../components/product";
import Reviews from "../components/reviews";
import { Suspense } from "react";
const ProductReviews = () => {
  return (
    <>
    <h1>Product Reviews</h1>  
    <Suspense fallback={<p>Loading product Details</p>}>
    <Products/>
    <Reviews/>
    </Suspense>    
    </>
  );
};

export default ProductReviews;