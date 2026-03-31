import { Button, TextField, Typography } from '@mui/material'
import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'; 
const Reg = () => {
  var navigate = useNavigate();
  var[empdata,setEmpData] = useState(
    { Empname: '',EmployeeID: '', phoneno: '', Department: '',Email: '' } );
const inputHandler = (e)=>{
    setEmpData({...empdata,[e.target.name]:e.target.value})
    console.log(empdata);
};
const submitHandler = ()=>{
  axios  .post("http://localhost:3000/",empdata)
        .then((res)=>{
            console.log(res);  
            alert(res.data.message );
            navigate("/")  
        })
        .catch((err)=>{
            console.log(err)
        })  
};
  return (
    <div>
      <form action="">
        <Typography variant="h3">
            Registration Form
        </Typography>
        <br />
        <TextField  variant="outlined" label="Employee Name" name="Empname" value={empdata.Empname} onChange={inputHandler}/>
        <br /><br />
        <TextField  variant="outlined" label="Employee Id" name="EmployeeID" value={empdata.EmployeeID} onChange={inputHandler}/>
        <br /><br />
        <TextField  variant="outlined" label="Phone number" name="phoneno" value={empdata.phoneno} onChange={inputHandler}/>
        <br /><br />
        <TextField  variant="outlined" label="Department" name="Department" value={empdata.Department} onChange={inputHandler}/>
        <br /> <br />
        <TextField  variant="outlined" label="Email address" name="Email" value={empdata.Email} onChange={inputHandler}/>
        <br /><br />
        <Button variant="contained" onClick={submitHandler}>Submit</Button>
      </form>
    </div>
  )
}

export default Reg