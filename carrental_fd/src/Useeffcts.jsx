import { useEffect, useState } from "react";

function Useffects(){

    const[count,setcount]=useState(0);
const[input,setinput]=useState("");
useEffect(()=>{
 console.log("hello");
    function check(){
        for(let i=0;i<10;i++){
            console.log(i);
        }
    }
    check();
},[input])
   
    
    return(
        <>
        useEffect
        <p>count:{count}</p>
        <button onClick={()=>setcount(count+1)}>increment</button>
        <input onChange={(e)=>setinput(e.target.value)} placeholder="enter your name"></input>
        <p>{input}</p>
        </>
    )
}
export default Useffects;