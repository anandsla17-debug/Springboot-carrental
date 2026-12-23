import axios from "axios";
import { useState } from "react";

function Update(){
const[carrentalid,setcarrentalid]=useState("");
const[phoneno,setphoneno]=useState(0);
const[carname,setcarname]=useState("");
const[consumername,setconsumername]=useState("");
const[carrentalprime,setcarrentalprime]=useState("");
const updatehandling=async(event)=>{
    event.preventDefault();
    const info={
        carrentalid,
        phoneno,
        carname,
        consumername,
        carrentalprime
    }
    try {
        const response=await axios.put("http://localhost:8080/Car/Updatecardata",info);
        const output= await response.data;
        alert(output);
    } catch (error) {
        alert("backend is not connected");
    }
}
    return(
        <div>
<form onSubmit={updatehandling}  className="container border mt-3 border-primary p-3 " style={{width:"300px"}}>
    <p  className="text-center h4">Update Form</p>
    <input onChange={(e)=>setcarrentalid(e.target.value)} className="form-control mt-2" placeholder="enter your car rental id"></input>
    <input onChange={(e)=>setphoneno(e.target.value)}  className="form-control mt-2" placeholder="enter your phone no"></input>
    <input  onChange={(e)=>setcarname(e.target.value)} className="form-control mt-2" placeholder="Enter your car name"></input>
    <input  onChange={(e)=>setconsumername(e.target.value)} className="form-control mt-2" placeholder="Enter your consumer name"></input>
    <input  onChange={(e)=>setcarrentalprime(e.target.value)} className="form-control mt-2" placeholder="Enter your price"></input>
    <button className="btn btn-warning  w-100 mt-2">Update</button>
</form>
        </div>
    )
}
export default Update;