import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React, { useEffect, useState } from 'react'
import axios from 'axios';
const Home = () => {
    var [empData,setEmpData] = useState([]);
    useEffect(()=>{
        axios
        .get("http://localhost:3000/")
        .then((res)=>{
            console.log(res.data);
            setEmpData(res.data)
        })
        .catch((err)=>{
            console.log(err)
        })
    },[]);
    const deleteHandler = (id)=>{
        console.log(id)
        axios
        .delete(`http://localhost:3000/${id}`)
        .then((res)=>{
            console.log(res.data);
            alert(res.data.message);
            window.location.reload();
        })
        .catch((err)=>{
            console.log(err)
        })
    }
  return (
    <div>
      <TableContainer>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>EmpName</TableCell>
                    <TableCell>EmpId</TableCell>
                    <TableCell>PhoneNo</TableCell>
                    <TableCell>Department</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Action</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {empData.map((val)=>{
                    return(
                        <TableRow>
                            <TableCell>{val.Empname}</TableCell>
                            <TableCell>{val.EmployeeID}</TableCell>
                            <TableCell>{val.phoneno}</TableCell>
                            <TableCell>{val.Department}</TableCell>
                            <TableCell>{val.Email}</TableCell>
                            <TableCell>
                                <button variant="contained" color="error"
                                onClick={()=>{deleteHandler(val._id)}}>                                    Delete
                                </button>
                            </TableCell>    
                        </TableRow>
                    )
                })}
            </TableBody>
        </Table>
      </TableContainer>
    </div>
  )
}

export default Home