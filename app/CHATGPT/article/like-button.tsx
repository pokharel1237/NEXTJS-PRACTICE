"use client"

import { useState } from "react";

const LikeButton = () => {
    const [like,setLike]=useState<number>(0);
  return (
    <>
    <button onClick={()=>setLike(like+1)}>Like</button> 
    <p>Likes:{like}</p>     
    </>
  );
};

export default LikeButton;