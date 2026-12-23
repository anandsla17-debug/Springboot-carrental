import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Update(){
     const location=useLocation();
               const car    =location.state;
    useEffect(()=>{

               console.log(car);//print 
    },[])
     
const[carrentalid,setcarrentalid]=useState(car.carrentalid);
const[phoneno,setphoneno]=useState(car.phoneno);
const[carname,setcarname]=useState(car.carname);
const[consumername,setconsumername]=useState(car.consumername);
const[carrentalprime,setcarrentalprime]=useState(car.carrentalprime);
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
    <label>carrentalid</label>
    <input value={carrentalid} onChange={(e)=>setcarrentalid(e.target.value)} className="form-control mt-2" placeholder="enter your car rental id"></input>
    <label>phone no</label>
    <input value={phoneno} onChange={(e)=>setphoneno(e.target.value)}  className="form-control mt-2" placeholder="enter your phone no"></input>
    <label>car name</label>
    <input  value={carname} onChange={(e)=>setcarname(e.target.value)} className="form-control mt-2" placeholder="Enter your car name"></input>
    <label>consumer name</label>
    <input value={consumername} onChange={(e)=>setconsumername(e.target.value)} className="form-control mt-2" placeholder="Enter your consumer name"></input>
    <label>Car price</label>
    <input value={carrentalprime}  onChange={(e)=>setcarrentalprime(e.target.value)} className="form-control mt-2" placeholder="Enter your price"></input>
    <button className="btn btn-warning  w-100 mt-2">Update</button>
    <Link to="/home" className="btn btn-secondary mt-2">Back</Link>
</form>
        </div>
    )
}
export default Update;