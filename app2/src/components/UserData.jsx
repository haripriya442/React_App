import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'

const UserData = () => {
    var[users,setusers] = useState([])
    //useEffect(()=>{},[])
    useEffect(()=>{
       //axios.get("url").then((res)=>{}).catch()
       axios
       .get("https://jsonplaceholder.typicode.com/users")
       .then((res)=>{
        console.log(res.data);
        setusers(res.data)
       })
       .catch((err)=>{
        console.log(err)
       })       
    },[])
  return (
    <div>
        <br></br>
        <Typography variant='h4'>Welcome to User Data</Typography>
        <br></br>
        <TableContainer>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Username</TableCell>
                        <TableCell>Email</TableCell>
                        <TableCell>City</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {users.map((val)=>{
                        return(
                            <TableRow>
                                <TableCell>{val.name}</TableCell>
                                <TableCell>{val.username}</TableCell>
                                <TableCell>{val.email}</TableCell>
                                <TableCell>{val.address.city}</TableCell>
                            </TableRow>
                        )
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    </div>
  )
}

export default UserData