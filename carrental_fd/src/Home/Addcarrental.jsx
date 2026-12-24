import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Addcarrental(){

     
const[distance,setdistance]=useState("");
const[location,setlocation]=useState("");
const[seatsize,setseatsize]=useState("");
const[acornonac,setacornonac]=useState("");
const[perssonalid,setperssonalid]=useState("");
const[phoneno,setphoneno]=useState("");

const[carname,setcarname]=useState("");
const[consumername,setconsumername]=useState("");
const[carrentalprime,setcarrentalprime]=useState("");
const navigate =useNavigate();
const addhandling=async(event)=>{
  
    event.preventDefault();
    const info={
    carname,carrentalprime,
    distance,location,
    seatsize,consumername,
    phoneno,acornonac,
    perssonalid
    }
    try {
        const response=await axios.post("http://localhost:8080/Car/Add",info);
        const output= await response.data;
        console.log(output);
        alert(output.consumername+" "+"carrental booking is compelted")
navigate("/home")
    } catch (error) {
        alert("backend is not connected");
    }
}
    return(
        <div>
<form onSubmit={addhandling}  className="container border mt-1 border-primary p-3 " style={{width:"300px"}}>
    <p  className="text-center h4">Add Form</p>
        <input  value={carname} onChange={(e)=>setcarname(e.target.value)} className="form-control mt-2" placeholder="Enter your car name"></input>
   <input  value={location} onChange={(e)=>setlocation(e.target.value)} className="form-control mt-2" placeholder="Enter your location"></input>
    <input value={distance} onChange={(e)=>setdistance(e.target.value)}  className="form-control mt-2" placeholder="enter your distance"></input>
   
    
  
    <input value={seatsize} onChange={(e)=>setseatsize(e.target.value)} className="form-control mt-2" placeholder="Enter your seat size"></input>
   
    <input value={acornonac}  onChange={(e)=>setacornonac(e.target.value)} className="form-control mt-2" placeholder="Enter your ac or non ac"></input>
    <input value={perssonalid}  onChange={(e)=>setperssonalid(e.target.value)} className="form-control mt-2" placeholder="Enter your personal id"></input>
    <input value={phoneno} onChange={(e)=>setphoneno(e.target.value)}  className="form-control mt-2" placeholder="enter your phone no"></input>
   

  
    <input value={consumername} onChange={(e)=>setconsumername(e.target.value)} className="form-control mt-2" placeholder="Enter your consumer name"></input>
   
    <input value={carrentalprime}  onChange={(e)=>setcarrentalprime(e.target.value)} className="form-control mt-2" placeholder="Enter your price"></input>
    <button className="btn btn-warning  w-100 mt-2">Add</button>
    <Link to="/home" className="btn btn-secondary mt-2">Back</Link>
</form>
        </div>
    )
}
export default Addcarrental;