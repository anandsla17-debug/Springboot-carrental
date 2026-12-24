import { useEffect, useState } from "react";
import axios from 'axios';
import { Link, useNavigate } from "react-router-dom";
function Home(){
    const [displaydata,setdisplay]=useState([]);
    const navigate=useNavigate();
    const[change,setchange]=useState("");
    useEffect(()=>{
async function Displaylogic(){
        try {
            const response=await axios.get("http://localhost:8080/Car/getcardata");
            const info=await response.data;
  console.log(info); // print
  setdisplay(info);
        } catch (error) {
            alert("backend is not connected");
        }
    }
    Displaylogic();
    },[change])
    // component did mount update =>loading

    function updatelogic(view){
navigate("/update",
    {
    state:view}
)

    }

    const deletelogic=async(view)=>{
        try {
            const response =await axios.delete(`http://localhost:8080/Car/delete/${view.carrentalid}`);
          const output =await response.data;
          setchange(output);
          console.log(change)
          alert(output);
            
        } catch (error) {
            alert("back is not connected");
        }

    }
    return(
        <div className="p-2">
            <div  className="d-flex justify-content-between gap-5 ">
                  <h1 className=" text-success">Car Rental Detials</h1>
            <Link to="/" className=" btn btn-danger " style={{height:"40px"}}>Logout</Link>
            </div>
          <Link to="/add" className="btn btn-success my-1">Add Carrental details</Link>
            <div className="d-flex gap-2 flex-wrap justify-content-center">
                {/* .filter(data=>data.carname=="abc car") */}
            {displaydata.map((view,index)=>(
<div key={index} className="card  border border-success p-2 text-black ps-5" style={{width:"300px"}}>
            
                <p>Car rental id:<span className="text-primary">{view.carrentalid}</span></p>
                <p> ac or non ac:<span className="text-primary">{view.acornonac}</span></p>
                <p>car name:<span className="text-primary">{view.carname}</span></p>
                <p>Car rental price:<span className="text-primary">{view.carrentalprime}</span></p>
                <p>consumer name:<span className="text-primary">{view.consumername}</span></p>
                <p>Distance:<span className="text-primary">{view.distance}</span></p>
                <p>Location:<span className="text-primary">{view.location}</span></p>
                <p>personal Id:<span className="text-primary">{view.perssonalid}</span></p>
                <p>Phone no:<span className="text-primary">{view.phoneno}</span></p>
                <p>seat size:<span className="text-primary">{view.seatsize}</span></p>
                <p><button onClick={()=>updatelogic(view)} className="btn btn-warning" to ="/update">Update</button></p>
                <p><button onClick={()=>deletelogic(view)} className="btn btn-danger">Delete</button></p>
            
        </div>
            ))
          
        
}
         </div>
        </div>
    )
}
export default Home;
